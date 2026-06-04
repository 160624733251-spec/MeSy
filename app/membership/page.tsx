'use client';

import { TopNav } from '@/components/navigation/top-nav';
import { BottomNav } from '@/components/navigation/bottom-nav';
import { Star, CheckCircle, Clock, XCircle, ChevronRight, GraduationCap } from 'lucide-react';
import Link from 'next/link';
import { useMode } from '@/lib/mode-context';
import { cn } from '@/lib/utils';

export default function MembershipPage() {
  const { mode } = useMode();
  const membershipStatus = 'none'; // none | pending | approved | rejected

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <main className="pb-24 max-w-lg mx-auto px-4 pt-4">
        {mode === 'resident' ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
              <Star className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="font-bold text-xl mb-2">Student Membership</h2>
            <p className="text-muted-foreground text-sm">
              Membership is only available in Student Zone. Switch to Student Zone to access.
            </p>
          </div>
        ) : membershipStatus === 'none' ? (
          <NoneState />
        ) : membershipStatus === 'pending' ? (
          <PendingState />
        ) : membershipStatus === 'approved' ? (
          <ApprovedState />
        ) : (
          <RejectedState />
        )}
      </main>
      <BottomNav />
    </div>
  );
}

function NoneState() {
  const benefits = [
    { icon: '⚡', text: 'Priority delivery on all orders' },
    { icon: '💰', text: '10% cashback on every purchase' },
    { icon: '🎁', text: 'Exclusive student-only deals' },
    { icon: '🆘', text: 'Free SOS Corner delivery' },
    { icon: '🏆', text: 'Monthly surprise rewards' },
    { icon: '🎓', text: 'Academic discounts year-round' },
  ];

  return (
    <div className="page-enter">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl gradient-hero-student text-white p-6 mb-6">
        <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10" />
        <div className="absolute -bottom-6 -left-4 w-24 h-24 rounded-full bg-white/10" />
        <div className="relative">
          <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mb-4">
            <GraduationCap className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Student Membership</h1>
          <p className="text-sm opacity-80">Unlock exclusive benefits designed for campus life</p>
        </div>
      </div>

      {/* Benefits */}
      <div className="bg-card rounded-2xl border border-border p-4 mb-6">
        <h2 className="font-bold text-base mb-3 text-foreground">What you get</h2>
        <div className="space-y-3">
          {benefits.map(({ icon, text }) => (
            <div key={text} className="flex items-center gap-3">
              <span className="text-lg">{icon}</span>
              <span className="text-sm text-foreground">{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <Link
        href="/membership/register"
        className="flex items-center justify-center gap-2 w-full py-4 gradient-primary text-white rounded-2xl text-base font-bold shadow-lg shadow-primary/20"
      >
        Register for Membership
        <ChevronRight className="w-5 h-5" />
      </Link>

      <p className="text-center text-xs text-muted-foreground mt-3">
        Free to register. Verification takes 24-48 hours.
      </p>
    </div>
  );
}

function PendingState() {
  return (
    <div className="page-enter text-center py-8">
      <div className="w-20 h-20 rounded-full bg-yellow-100 dark:bg-yellow-900/20 flex items-center justify-center mx-auto mb-4">
        <Clock className="w-10 h-10 text-yellow-500" />
      </div>
      <span className="inline-block bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 text-xs font-bold px-3 py-1 rounded-full mb-4">
        PENDING VERIFICATION
      </span>
      <h2 className="font-bold text-xl mb-2 text-foreground">Verification Under Review</h2>
      <p className="text-muted-foreground text-sm max-w-xs mx-auto mb-6">
        Your application has been submitted. Our team will verify your student ID within 24-48 hours.
      </p>
      <div className="bg-card rounded-2xl border border-border p-4 text-left">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Submitted Info</p>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-muted-foreground">Name</span><span className="font-medium">—</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">College</span><span className="font-medium">—</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Method</span><span className="font-medium">ID Card Upload</span></div>
        </div>
      </div>
    </div>
  );
}

function ApprovedState() {
  return (
    <div className="page-enter text-center py-8">
      <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center mx-auto mb-4">
        <CheckCircle className="w-10 h-10 text-green-500" />
      </div>
      <span className="inline-block bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs font-bold px-3 py-1 rounded-full mb-4">
        MEMBERSHIP ACTIVE
      </span>
      <h2 className="font-bold text-xl mb-2 text-foreground">Welcome, Student!</h2>
      <p className="text-muted-foreground text-sm mb-6">All your membership benefits are now unlocked.</p>

      <div className="gradient-hero-student rounded-2xl p-4 text-white mb-4">
        <p className="text-xs opacity-70 mb-1">Membership ID</p>
        <p className="font-mono font-bold text-lg">MBR-XXXXXXXX</p>
      </div>
    </div>
  );
}

function RejectedState() {
  return (
    <div className="page-enter text-center py-8">
      <div className="w-20 h-20 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center mx-auto mb-4">
        <XCircle className="w-10 h-10 text-destructive" />
      </div>
      <span className="inline-block bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400 text-xs font-bold px-3 py-1 rounded-full mb-4">
        VERIFICATION REJECTED
      </span>
      <h2 className="font-bold text-xl mb-2 text-foreground">Application Rejected</h2>
      <p className="text-muted-foreground text-sm max-w-xs mx-auto mb-6">
        Your student ID could not be verified. Please resubmit with a valid document.
      </p>
      <Link
        href="/membership/register"
        className="flex items-center justify-center gap-2 w-full py-4 bg-destructive text-destructive-foreground rounded-2xl text-base font-bold"
      >
        Resubmit Application
      </Link>
    </div>
  );
}
