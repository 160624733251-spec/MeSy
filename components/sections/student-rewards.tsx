'use client';

import { Gift, Flame, TrendingUp, Users, Trophy } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const rewardCards = [
  { icon: Flame, label: 'Daily Streak', value: '7 Days', color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-950/20' },
  { icon: TrendingUp, label: 'Reward Points', value: '1,240 pts', color: 'text-primary', bg: 'bg-primary/5' },
  { icon: Gift, label: 'Cashback', value: '₹85', color: 'text-secondary', bg: 'bg-secondary/5' },
  { icon: Users, label: 'Referrals', value: '3 Friends', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-950/20' },
];

const badges = [
  { name: 'Early Bird', emoji: '🌅', earned: true },
  { name: 'Top Buyer', emoji: '🏆', earned: true },
  { name: 'Referrer', emoji: '🤝', earned: false },
  { name: 'Streak Hero', emoji: '🔥', earned: false },
];

export function StudentRewards() {
  return (
    <section className="mb-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-xl bg-accent/20 flex items-center justify-center">
          <Trophy className="w-4 h-4 text-accent-foreground" />
        </div>
        <div>
          <h2 className="font-bold text-lg text-foreground">Student Rewards</h2>
          <p className="text-xs text-muted-foreground">Earn points with every order</p>
        </div>
        <Link href="/rewards" className="ml-auto text-xs font-semibold text-primary hover:underline">
          View all
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        {rewardCards.map(({ icon: Icon, label, value, color, bg }) => (
          <div key={label} className={cn('rounded-2xl p-3 border border-border', bg)}>
            <Icon className={cn('w-5 h-5 mb-2', color)} />
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className={cn('font-bold text-sm mt-0.5', color)}>{value}</p>
          </div>
        ))}
      </div>

      {/* Badges */}
      <div className="bg-card rounded-2xl border border-border p-3">
        <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Achievement Badges</p>
        <div className="flex gap-3">
          {badges.map(({ name, emoji, earned }) => (
            <div key={name} className={cn('flex flex-col items-center gap-1 flex-1', !earned && 'opacity-40')}>
              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-xl">
                {emoji}
              </div>
              <span className="text-[10px] font-medium text-center leading-tight">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
