'use client';

import { GraduationCap, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { SosCorner } from '@/components/sections/sos-corner';
import { AcademicEssentials } from '@/components/sections/academic-essentials';
import { HostelEssentials } from '@/components/sections/hostel-essentials';
import { StudentMembershipCard } from '@/components/sections/student-membership-card';
import { StudentRewards } from '@/components/sections/student-rewards';
import { FoodSnacksSection } from '@/components/sections/food-snacks';

export function StudentHome() {
  return (
    <div className="page-enter">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl mx-4 mb-6 gradient-hero-student text-white p-5">
        <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-white/10" />
        <div className="absolute -bottom-8 -left-4 w-20 h-20 rounded-full bg-white/10" />
        <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
          <Sparkles className="w-4 h-4" />
        </div>

        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap className="w-5 h-5" />
            <span className="text-xs font-semibold opacity-80 uppercase tracking-wide">Student Zone</span>
          </div>
          <h1 className="text-xl font-bold leading-tight mb-1">
            Designed for<br />Student Life
          </h1>
          <p className="text-sm opacity-80 mb-4">
            Everything you need, delivered fast to campus
          </p>
          <Link
            href="/membership/register"
            className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white text-sm font-semibold px-4 py-2 rounded-full transition-all"
          >
            Get Student Card
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3 mx-4 mb-6">
        {[
          { label: 'Fast Delivery', value: '15 min', emoji: '⚡' },
          { label: 'Student Deals', value: '50+ Offers', emoji: '🎓' },
          { label: 'SOS Items', value: '24/7', emoji: '🆘' },
        ].map(({ label, value, emoji }) => (
          <div key={label} className="bg-card rounded-xl border border-border p-3 text-center">
            <div className="text-xl mb-1">{emoji}</div>
            <p className="font-bold text-sm">{value}</p>
            <p className="text-[10px] text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      <div className="px-4">
        <SosCorner />
        <AcademicEssentials />
        <HostelEssentials />
        <StudentMembershipCard />
        <StudentRewards />
        <FoodSnacksSection compact />
      </div>
    </div>
  );
}
