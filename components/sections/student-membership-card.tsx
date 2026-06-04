'use client';

import { Star, CheckCircle, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const benefits = [
  'Priority delivery on all orders',
  '10% cashback on every purchase',
  'Exclusive student-only deals',
  'Free SOS Corner delivery',
  'Monthly surprise rewards',
];

export function StudentMembershipCard() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const status = 'none' as any;

  if (status === 'approved') {
    return (
      <section className="mb-6">
        <div className="gradient-primary rounded-2xl p-4 text-white">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs opacity-80 font-medium">Student Membership</p>
              <h3 className="font-bold text-lg">Active Member</h3>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <Star className="w-5 h-5 fill-white text-white" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-300" />
            <span className="text-sm opacity-90">All benefits unlocked</span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mb-6">
      <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-primary/10" />
        <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-accent/10" />

        <div className="relative p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
              <Star className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-base text-foreground">Student Membership</h3>
              <p className="text-xs text-muted-foreground">Unlock exclusive benefits</p>
            </div>
          </div>

          <div className="space-y-1.5 mb-4">
            {benefits.slice(0, 3).map((b) => (
              <div key={b} className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-secondary flex-shrink-0" />
                <span className="text-xs text-foreground">{b}</span>
              </div>
            ))}
          </div>

          <Link
            href="/membership/register"
            className="flex items-center justify-center gap-2 w-full py-2.5 gradient-primary text-white rounded-xl text-sm font-semibold"
          >
            Register Now
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
