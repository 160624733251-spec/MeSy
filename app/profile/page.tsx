'use client';

import { TopNav } from '@/components/navigation/top-nav';
import { BottomNav } from '@/components/navigation/bottom-nav';
import {
  User, GraduationCap, Wallet, Star, Shield, Edit3,
  Phone, Mail, BadgeCheck, Clock, ChevronRight
} from 'lucide-react';
import { useMode } from '@/lib/mode-context';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function ProfilePage() {
  const { mode } = useMode();

  const user = {
    name: 'Arjun Sharma',
    email: 'arjun@student.edu',
    mobile: '+91 98765 43210',
    avatar: 'AS',
    walletBalance: 245.50,
    rewardPoints: 1240,
    membershipId: 'MBR-A8B3C2D1',
    membershipStatus: 'approved' as const,
    college: 'IIT Delhi',
    course: 'B.Tech Computer Science',
    rollNumber: '2023CS0042',
    studentId: 'STU20230042',
    verificationMethod: 'id_card',
  };

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <main className="pb-24 max-w-lg mx-auto px-4 pt-4">
        {/* Profile Header */}
        <div className="relative overflow-hidden rounded-2xl gradient-hero-student text-white p-5 mb-6">
          <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/10" />
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-2xl font-bold">
              {user.avatar}
            </div>
            <div className="flex-1">
              <h1 className="font-bold text-xl">{user.name}</h1>
              <p className="text-sm opacity-80">{user.email}</p>
              {mode === 'student' && (
                <span className="inline-flex items-center gap-1 mt-1 bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  <BadgeCheck className="w-3 h-3" /> Student Member
                </span>
              )}
            </div>
            <button className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
              <Edit3 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Wallet & Rewards */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-card rounded-2xl border border-border p-4">
            <Wallet className="w-5 h-5 text-secondary mb-2" />
            <p className="text-xs text-muted-foreground">Wallet Balance</p>
            <p className="font-bold text-lg text-foreground">₹{user.walletBalance.toFixed(2)}</p>
          </div>
          <div className="bg-card rounded-2xl border border-border p-4">
            <Star className="w-5 h-5 text-accent mb-2" style={{ color: 'hsl(38 92% 50%)' }} />
            <p className="text-xs text-muted-foreground">Reward Points</p>
            <p className="font-bold text-lg text-foreground">{user.rewardPoints.toLocaleString()} pts</p>
          </div>
        </div>

        {/* Membership Info (Student Only) */}
        {mode === 'student' && (
          <ProfileSection title="Membership Information" icon={Shield}>
            <InfoRow label="Membership Status" value={
              <StatusBadge status={user.membershipStatus} />
            } />
            <InfoRow label="Membership ID" value={user.membershipId} mono />
            <div className="mt-2">
              <Link href="/membership" className="flex items-center justify-between text-sm text-primary font-semibold">
                View membership details <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </ProfileSection>
        )}

        {/* Student Information (Student Only) */}
        {mode === 'student' && (
          <ProfileSection title="Student Information" icon={GraduationCap}>
            <InfoRow label="College" value={user.college} />
            <InfoRow label="Course" value={user.course} />
            <InfoRow label="Roll Number" value={user.rollNumber} mono />
            <InfoRow label="Student ID" value={user.studentId} mono />
          </ProfileSection>
        )}

        {/* Account Information */}
        <ProfileSection title="Account Information" icon={User}>
          <InfoRow label="Mobile Number" value={user.mobile} icon={Phone} />
          <InfoRow label="Email Address" value={user.email} icon={Mail} />
        </ProfileSection>

        {/* Actions */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden mb-4">
          {[
            { label: 'Edit Profile', icon: Edit3, href: '/profile/edit' },
            { label: 'Order History', icon: Clock, href: '/orders' },
            { label: 'Help & Support', icon: Shield, href: '/support' },
          ].map(({ label, icon: Icon, href }) => (
            <Link
              key={label}
              href={href}
              className="flex items-center justify-between px-4 py-3.5 hover:bg-muted/50 transition-colors border-b border-border last:border-0"
            >
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">{label}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Link>
          ))}
        </div>

        <button className="w-full py-3 rounded-2xl border border-destructive/30 text-destructive text-sm font-semibold hover:bg-destructive/5 transition-colors">
          Sign Out
        </button>
      </main>
      <BottomNav />
    </div>
  );
}

function ProfileSection({ title, icon: Icon, children }: {
  title: string; icon: React.ElementType; children: React.ReactNode;
}) {
  return (
    <div className="bg-card rounded-2xl border border-border p-4 mb-4">
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-4 h-4 text-primary" />
        <h3 className="font-semibold text-sm text-foreground">{title}</h3>
      </div>
      <div className="space-y-2.5">{children}</div>
    </div>
  );
}

function InfoRow({ label, value, mono = false, icon: Icon }: {
  label: string; value: React.ReactNode; mono?: boolean; icon?: React.ElementType;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        {Icon && <Icon className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />}
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      {typeof value === 'string' ? (
        <span className={cn('text-xs font-medium text-foreground text-right', mono && 'font-mono')}>
          {value}
        </span>
      ) : value}
    </div>
  );
}

function StatusBadge({ status }: { status: 'pending' | 'approved' | 'rejected' }) {
  const config = {
    pending: { label: 'Pending', className: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400' },
    approved: { label: 'Active', className: 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400' },
    rejected: { label: 'Rejected', className: 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400' },
  };
  const { label, className } = config[status];
  return (
    <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', className)}>
      {label}
    </span>
  );
}
