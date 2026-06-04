'use client';

import { TopNav } from '@/components/navigation/top-nav';
import { BottomNav } from '@/components/navigation/bottom-nav';
import { useMode } from '@/lib/mode-context';
import { Search, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const studentCategories: { name: string; slug: string; emoji: string; desc: string; color: string; badge?: string }[] = [
  { name: 'SOS Corner', slug: 'sos-corner', emoji: '🆘', desc: 'Emergency essentials', color: 'bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800', badge: 'FAST' },
  { name: 'Academic Essentials', slug: 'academic-essentials', emoji: '📚', desc: 'Stationery & study tools', color: 'bg-primary/5 border-primary/20' },
  { name: 'Hostel Essentials', slug: 'hostel-essentials', emoji: '🏠', desc: 'Daily hostel needs', color: 'bg-secondary/5 border-secondary/20' },
  { name: 'Food & Snacks', slug: 'food-snacks', emoji: '🍜', desc: 'Meals & quick bites', color: 'bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800' },
  { name: 'Student Membership', slug: 'student-membership', emoji: '🎓', desc: 'Membership benefits', color: 'bg-primary/5 border-primary/20' },
  { name: 'Student Rewards', slug: 'student-rewards', emoji: '🏆', desc: 'Points & cashback', color: 'bg-accent/10 border-accent/30' },
];

const residentCategories: { name: string; slug: string; emoji: string; desc: string; color: string; badge?: string }[] = [
  { name: 'Groceries', slug: 'groceries', emoji: '🛒', desc: 'Fresh & packaged goods', color: 'bg-secondary/5 border-secondary/20' },
  { name: 'Food & Snacks', slug: 'food-snacks', emoji: '🍜', desc: 'Meals & quick bites', color: 'bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800' },
  { name: 'Electronics', slug: 'electronics', emoji: '📱', desc: 'Gadgets & accessories', color: 'bg-primary/5 border-primary/20' },
  { name: 'Pharmacy', slug: 'pharmacy', emoji: '💊', desc: 'Medicines & health care', color: 'bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800' },
  { name: 'Household', slug: 'household', emoji: '🏡', desc: 'Home & cleaning supplies', color: 'bg-secondary/5 border-secondary/20' },
  { name: 'Personal Care', slug: 'personal-care', emoji: '🧴', desc: 'Skincare & hygiene', color: 'bg-pink-50 dark:bg-pink-950/20 border-pink-200 dark:border-pink-800' },
];

export default function CategoriesPage() {
  const { mode } = useMode();
  const categories = mode === 'student' ? studentCategories : residentCategories;

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <main className="pb-24 max-w-lg mx-auto px-4 pt-4">
        <h1 className="font-bold text-2xl text-foreground mb-4">Categories</h1>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search categories..."
            className="w-full h-11 pl-10 pr-4 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        {/* Mode Banner */}
        <div className={cn(
          'rounded-2xl p-4 mb-6 text-white',
          mode === 'student' ? 'gradient-hero-student' : 'gradient-hero-resident'
        )}>
          <p className="text-xs opacity-80 uppercase tracking-wide font-semibold mb-1">
            {mode === 'student' ? 'Student Zone' : 'Resident Zone'}
          </p>
          <p className="font-bold text-base">
            {mode === 'student' ? 'Campus essentials at your fingertips' : 'Your community store'}
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 gap-3">
          {categories.map(({ name, slug, emoji, desc, color, badge }) => (
            <Link
              key={slug}
              href={`/categories/${slug}`}
              className={cn(
                'flex flex-col p-4 rounded-2xl border card-hover relative overflow-hidden',
                color
              )}
            >
              {badge && (
                <span className="absolute top-2 right-2 text-[9px] font-bold bg-destructive text-destructive-foreground px-1.5 py-0.5 rounded-full">
                  {badge}
                </span>
              )}
              <span className="text-3xl mb-3">{emoji}</span>
              <p className="font-bold text-sm text-foreground leading-tight">{name}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{desc}</p>
              <ChevronRight className="absolute right-3 bottom-3 w-4 h-4 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
