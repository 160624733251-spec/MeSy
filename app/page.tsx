'use client';

import { TopNav } from '@/components/navigation/top-nav';
import { BottomNav } from '@/components/navigation/bottom-nav';
import { StudentHome } from '@/components/home/student-home';
import { ResidentHome } from '@/components/home/resident-home';
import { useMode } from '@/lib/mode-context';

export default function Home() {
  const { mode } = useMode();

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <main className="pb-24 max-w-lg mx-auto">
        {mode === 'student' ? <StudentHome /> : <ResidentHome />}
      </main>
      <BottomNav />
    </div>
  );
}
