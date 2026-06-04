'use client';

import { useMode } from '@/lib/mode-context';
import { useTheme } from 'next-themes';
import { ShoppingCart, Bell, Moon, Sun, GraduationCap, Building2 } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function TopNav() {
  const { mode, setMode } = useMode();
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="flex items-center justify-between px-4 h-14">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">M</span>
          </div>
          <span className="font-bold text-lg tracking-tight">MeSy</span>
        </Link>

        {/* Mode Switcher */}
        <div className="flex items-center bg-muted rounded-full p-1 gap-1">
          <button
            onClick={() => setMode('student')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-300',
              mode === 'student'
                ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/30'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            Student
          </button>
          <button
            onClick={() => setMode('resident')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-300',
              mode === 'resident'
                ? 'bg-secondary text-secondary-foreground shadow-sm shadow-secondary/30'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <Building2 className="w-3.5 h-3.5" />
            Resident
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
          >
            <Sun className="w-4 h-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute w-4 h-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </button>
          <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-muted transition-colors relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full" />
          </button>
          <Link
            href="/cart"
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-muted transition-colors relative"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-primary-foreground text-[9px] font-bold rounded-full flex items-center justify-center">
              2
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
