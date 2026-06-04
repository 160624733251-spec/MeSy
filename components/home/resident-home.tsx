'use client';

import { Building2, ArrowRight, Star } from 'lucide-react';
import Link from 'next/link';
import { GroceriesSection } from '@/components/sections/groceries';
import { FoodSnacksSection } from '@/components/sections/food-snacks';
import { PharmacySection } from '@/components/sections/pharmacy';
import { ElectronicsSection } from '@/components/sections/electronics';

const quickCategories = [
  { name: 'Vegetables', emoji: '🥦', href: '/categories/groceries' },
  { name: 'Fruits', emoji: '🍎', href: '/categories/groceries' },
  { name: 'Dairy', emoji: '🥛', href: '/categories/groceries' },
  { name: 'Pharmacy', emoji: '💊', href: '/categories/pharmacy' },
  { name: 'Electronics', emoji: '📱', href: '/categories/electronics' },
  { name: 'Snacks', emoji: '🍿', href: '/categories/food' },
];

export function ResidentHome() {
  return (
    <div className="page-enter">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl mx-4 mb-6 gradient-hero-resident text-white p-5">
        <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-white/10" />
        <div className="absolute -bottom-8 -left-4 w-20 h-20 rounded-full bg-white/10" />
        <div className="absolute top-4 right-4">
          <Star className="w-5 h-5 opacity-60" />
        </div>

        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <Building2 className="w-5 h-5" />
            <span className="text-xs font-semibold opacity-80 uppercase tracking-wide">Resident Zone</span>
          </div>
          <h1 className="text-xl font-bold leading-tight mb-1">
            Everything for<br />Your Community
          </h1>
          <p className="text-sm opacity-80 mb-4">
            Groceries, food, pharmacy & more — delivered fast
          </p>
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white text-sm font-semibold px-4 py-2 rounded-full transition-all"
          >
            Browse All
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Quick Categories */}
      <div className="px-4 mb-6">
        <h2 className="font-bold text-base text-foreground mb-3">Quick Shop</h2>
        <div className="grid grid-cols-3 gap-3">
          {quickCategories.map(({ name, emoji, href }) => (
            <Link
              key={name}
              href={href}
              className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-card border border-border card-hover"
            >
              <span className="text-2xl">{emoji}</span>
              <span className="text-xs font-semibold text-foreground">{name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3 mx-4 mb-6">
        {[
          { label: 'Free Delivery', value: 'Over ₹299', emoji: '🚚' },
          { label: 'Fresh Items', value: 'Daily Stock', emoji: '🌿' },
          { label: 'Products', value: '500+', emoji: '🛒' },
        ].map(({ label, value, emoji }) => (
          <div key={label} className="bg-card rounded-xl border border-border p-3 text-center">
            <div className="text-xl mb-1">{emoji}</div>
            <p className="font-bold text-sm">{value}</p>
            <p className="text-[10px] text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      <div className="px-4">
        <GroceriesSection />
        <FoodSnacksSection compact />
        <PharmacySection />
        <ElectronicsSection />
      </div>
    </div>
  );
}
