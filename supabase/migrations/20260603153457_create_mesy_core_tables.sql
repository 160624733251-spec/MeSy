/*
  # MeSy Application Core Tables

  ## Summary
  Creates all core tables for the MeSy application including users, memberships,
  products, orders, rewards, and wallets.

  ## New Tables

  ### users
  - Extended user profile linked to auth.users
  - Stores mode preference (student/resident), personal info, contact details

  ### categories
  - Product categories with zone targeting (student/resident/both)
  - Display order and icon support

  ### products
  - Full product catalog with category linkage
  - Zone targeting, pricing, stock, images, ratings

  ### memberships
  - Student membership registrations with personal & academic info
  - Verification status tracking (pending/approved/rejected)

  ### membership_verifications
  - Verification submissions with ID upload or email verification
  - Status history and rejection reasons

  ### orders
  - Customer orders with items (JSONB), status, and total

  ### rewards
  - Reward transactions (earned/redeemed) with points tracking
  - Achievement badges and daily streak support

  ### wallets
  - User wallet balances and transaction history (JSONB)

  ## Security
  - RLS enabled on all tables
  - Users can only access their own data
  - Authenticated-only access for all personal data
*/

-- ============================================================
-- USERS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  date_of_birth date,
  gender text,
  mobile_number text,
  email text,
  mode_preference text DEFAULT 'student' CHECK (mode_preference IN ('student', 'resident')),
  avatar_url text,
  wallet_balance numeric(10,2) DEFAULT 0,
  reward_points integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON users FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- ============================================================
-- CATEGORIES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  icon text,
  image_url text,
  zone text DEFAULT 'both' CHECK (zone IN ('student', 'resident', 'both')),
  display_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active categories"
  ON categories FOR SELECT
  TO authenticated
  USING (is_active = true);

-- ============================================================
-- PRODUCTS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  name text NOT NULL,
  description text,
  price numeric(10,2) NOT NULL DEFAULT 0,
  original_price numeric(10,2),
  image_url text,
  rating numeric(3,2) DEFAULT 0,
  review_count integer DEFAULT 0,
  delivery_time text DEFAULT '30 min',
  stock_quantity integer DEFAULT 100,
  zone text DEFAULT 'both' CHECK (zone IN ('student', 'resident', 'both')),
  is_active boolean DEFAULT true,
  tags text[],
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active products"
  ON products FOR SELECT
  TO authenticated
  USING (is_active = true);

-- ============================================================
-- MEMBERSHIPS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS memberships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  membership_id text UNIQUE NOT NULL DEFAULT 'MBR-' || upper(substring(gen_random_uuid()::text, 1, 8)),
  -- Personal Information
  full_name text NOT NULL,
  date_of_birth date,
  age integer,
  gender text,
  mobile_number text NOT NULL,
  email text NOT NULL,
  -- Academic Information
  college_name text NOT NULL,
  course text NOT NULL,
  roll_number text NOT NULL,
  student_id_number text NOT NULL,
  -- Verification
  verification_method text CHECK (verification_method IN ('id_card', 'college_email')),
  college_id_url text,
  college_email text,
  -- Status
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  rejection_reason text,
  approved_at timestamptz,
  rejected_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE memberships ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own membership"
  ON memberships FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own membership"
  ON memberships FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own membership"
  ON memberships FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- MEMBERSHIP VERIFICATIONS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS membership_verifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  membership_id uuid NOT NULL REFERENCES memberships(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  method text NOT NULL CHECK (method IN ('id_card', 'college_email')),
  document_url text,
  verification_email text,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  reviewed_by text,
  notes text,
  created_at timestamptz DEFAULT now(),
  reviewed_at timestamptz
);

ALTER TABLE membership_verifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own verifications"
  ON membership_verifications FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own verifications"
  ON membership_verifications FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- ORDERS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  order_number text UNIQUE NOT NULL DEFAULT 'ORD-' || upper(substring(gen_random_uuid()::text, 1, 10)),
  items jsonb NOT NULL DEFAULT '[]',
  subtotal numeric(10,2) DEFAULT 0,
  discount numeric(10,2) DEFAULT 0,
  delivery_fee numeric(10,2) DEFAULT 0,
  total numeric(10,2) NOT NULL DEFAULT 0,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled')),
  delivery_address jsonb,
  payment_method text,
  payment_status text DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
  notes text,
  zone text DEFAULT 'student' CHECK (zone IN ('student', 'resident')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own orders"
  ON orders FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- REWARDS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS rewards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  type text NOT NULL CHECK (type IN ('earned', 'redeemed', 'bonus', 'referral', 'streak', 'achievement')),
  points integer NOT NULL DEFAULT 0,
  description text,
  reference_id text,
  streak_day integer,
  badge_name text,
  cashback_amount numeric(10,2),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE rewards ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own rewards"
  ON rewards FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own rewards"
  ON rewards FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- WALLETS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS wallets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid UNIQUE NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  balance numeric(10,2) DEFAULT 0,
  total_earned numeric(10,2) DEFAULT 0,
  total_spent numeric(10,2) DEFAULT 0,
  transactions jsonb DEFAULT '[]',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE wallets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own wallet"
  ON wallets FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own wallet"
  ON wallets FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own wallet"
  ON wallets FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- SEED CATEGORIES
-- ============================================================
INSERT INTO categories (name, slug, description, icon, zone, display_order) VALUES
  ('SOS Corner', 'sos-corner', 'Emergency student essentials', 'AlertTriangle', 'student', 1),
  ('Academic Essentials', 'academic-essentials', 'Stationery and study materials', 'BookOpen', 'student', 2),
  ('Hostel Essentials', 'hostel-essentials', 'Daily hostel needs', 'Home', 'student', 3),
  ('Student Membership', 'student-membership', 'Student membership benefits', 'Star', 'student', 4),
  ('Student Rewards', 'student-rewards', 'Points and cashback', 'Gift', 'student', 5),
  ('Groceries', 'groceries', 'Fresh and packaged groceries', 'ShoppingBasket', 'resident', 1),
  ('Food & Snacks', 'food-snacks', 'Meals and snacks delivery', 'UtensilsCrossed', 'both', 2),
  ('Electronics', 'electronics', 'Gadgets and accessories', 'Smartphone', 'resident', 3),
  ('Pharmacy', 'pharmacy', 'Medicines and health care', 'Pill', 'resident', 4)
ON CONFLICT (slug) DO NOTHING;
