'use client';

import { TopNav } from '@/components/navigation/top-nav';
import { BottomNav } from '@/components/navigation/bottom-nav';
import { Flame, Gift, Users, Trophy, Star, Zap, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const recentActivity = [
  { type: 'earned', points: 50, desc: 'Order #ORD-001 delivered', time: '2 hours ago' },
  { type: 'earned', points: 100, desc: 'Referral bonus — Priya joined', time: 'Yesterday' },
  { type: 'redeemed', points: -200, desc: 'Redeemed for ₹20 cashback', time: '3 days ago' },
  { type: 'earned', points: 25, desc: 'Daily streak — Day 7', time: '4 days ago' },
  { type: 'earned', points: 150, desc: 'First order bonus', time: '1 week ago' },
];

const badges = [
  { name: 'Early Bird', emoji: '🌅', earned: true, desc: 'First order before 8 AM' },
  { name: 'Top Buyer', emoji: '🏆', earned: true, desc: '10 orders completed' },
  { name: 'Referrer', emoji: '🤝', earned: false, desc: 'Refer 5 friends' },
  { name: 'Streak Hero', emoji: '🔥', earned: false, desc: '30-day streak' },
  { name: 'SOS Hero', emoji: '🆘', earned: false, desc: 'Used SOS 3 times' },
  { name: 'Night Owl', emoji: '🦉', earned: false, desc: 'Order after midnight' },
];

export default function RewardsPage() {
  const totalPoints = 1240;
  const streakDays = 7;
  const cashbackEarned = 85;

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <main className="pb-24 max-w-lg mx-auto px-4 pt-4">
        <h1 className="font-bold text-2xl text-foreground mb-4">Rewards</h1>

        {/* Points Banner */}
        <div className="gradient-hero-student text-white rounded-2xl p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs opacity-80 uppercase tracking-wide font-semibold">Total Points</p>
              <p className="text-4xl font-bold">{totalPoints.toLocaleString()}</p>
              <p className="text-sm opacity-80 mt-1">≈ ₹{(totalPoints / 10).toFixed(0)} cashback value</p>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
              <Trophy className="w-8 h-8 text-white" />
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-1 bg-white/10 rounded-xl p-2.5 text-center">
              <Flame className="w-4 h-4 mx-auto mb-1 text-orange-300" />
              <p className="font-bold text-sm">{streakDays} Days</p>
              <p className="text-[10px] opacity-70">Streak</p>
            </div>
            <div className="flex-1 bg-white/10 rounded-xl p-2.5 text-center">
              <Gift className="w-4 h-4 mx-auto mb-1 text-green-300" />
              <p className="font-bold text-sm">₹{cashbackEarned}</p>
              <p className="text-[10px] opacity-70">Cashback</p>
            </div>
            <div className="flex-1 bg-white/10 rounded-xl p-2.5 text-center">
              <Users className="w-4 h-4 mx-auto mb-1 text-blue-300" />
              <p className="font-bold text-sm">3</p>
              <p className="text-[10px] opacity-70">Referrals</p>
            </div>
          </div>
        </div>

        {/* Redeem */}
        <div className="bg-card rounded-2xl border border-border p-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-base text-foreground">Redeem Points</h2>
            <Zap className="w-4 h-4 text-accent" style={{ color: 'hsl(38 92% 50%)' }} />
          </div>
          <p className="text-xs text-muted-foreground mb-4">100 points = ₹10 cashback to wallet</p>
          <div className="grid grid-cols-3 gap-2">
            {[100, 500, 1000].map((pts) => (
              <button
                key={pts}
                disabled={totalPoints < pts}
                className={cn(
                  'py-2.5 rounded-xl text-xs font-bold border transition-all',
                  totalPoints >= pts
                    ? 'bg-primary/10 text-primary border-primary/20 hover:bg-primary hover:text-white'
                    : 'bg-muted text-muted-foreground border-transparent cursor-not-allowed'
                )}
              >
                {pts} pts<br />
                <span className="font-normal opacity-70">= ₹{pts / 10}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Referral Card */}
        <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-2xl border border-secondary/20 p-4 mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
              <Users className="w-5 h-5 text-secondary" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-foreground">Refer & Earn</h3>
              <p className="text-xs text-muted-foreground">Get 100 pts per referral</p>
            </div>
          </div>
          <div className="bg-background rounded-xl p-3 flex items-center justify-between mb-3">
            <span className="font-mono text-sm font-bold text-foreground tracking-widest">ARJUN2024</span>
            <button className="text-xs font-bold text-primary">Copy</button>
          </div>
          <p className="text-[11px] text-muted-foreground">Share your code and earn 100 points when your friend places their first order.</p>
        </div>

        {/* Achievement Badges */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-base text-foreground">Achievements</h2>
            <span className="text-xs text-muted-foreground">2/6 earned</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {badges.map(({ name, emoji, earned, desc }) => (
              <div
                key={name}
                className={cn(
                  'bg-card rounded-2xl border border-border p-3 flex flex-col items-center gap-2 text-center',
                  !earned && 'opacity-50'
                )}
              >
                <div className={cn(
                  'w-12 h-12 rounded-xl flex items-center justify-center text-2xl',
                  earned ? 'bg-accent/10' : 'bg-muted'
                )}>
                  {emoji}
                </div>
                <p className="text-[11px] font-bold text-foreground">{name}</p>
                <p className="text-[10px] text-muted-foreground leading-tight">{desc}</p>
                {earned && (
                  <span className="text-[9px] font-bold text-secondary uppercase tracking-wide">Earned</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-card rounded-2xl border border-border p-4">
          <h2 className="font-bold text-base text-foreground mb-3">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map(({ type, points, desc, time }, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{desc}</p>
                  <p className="text-[11px] text-muted-foreground">{time}</p>
                </div>
                <span className={cn(
                  'text-sm font-bold ml-4 flex-shrink-0',
                  type === 'earned' ? 'text-secondary' : 'text-destructive'
                )}>
                  {type === 'earned' ? '+' : ''}{points} pts
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
