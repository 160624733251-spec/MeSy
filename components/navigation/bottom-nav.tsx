'use client';

import { useMode } from '@/lib/mode-context';
import { Home, Grid3X3, Gift, Star, ShoppingCart, User, Package } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const studentNav = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/categories', icon: Grid3X3, label: 'Categories' },
  { href: '/rewards', icon: Gift, label: 'Rewards' },
  { href: '/membership', icon: Star, label: 'Membership' },
  { href: '/cart', icon: ShoppingCart, label: 'Cart' },
  { href: '/profile', icon: User, label: 'Profile' },
];

const residentNav = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/categories', icon: Grid3X3, label: 'Categories' },
  { href: '/orders', icon: Package, label: 'Orders' },
  { href: '/cart', icon: ShoppingCart, label: 'Cart' },
  { href: '/profile', icon: User, label: 'Profile' },
];

export function BottomNav() {
  const { mode } = useMode();
  const pathname = usePathname();
  const navItems = mode === 'student' ? studentNav : residentNav;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-xl border-t border-border">
      <div className="flex items-center justify-around px-2 py-2 pb-safe">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200',
                isActive
                  ? mode === 'student'
                    ? 'text-primary'
                    : 'text-secondary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <div className={cn(
                'w-8 h-8 flex items-center justify-center rounded-xl transition-all duration-200',
                isActive
                  ? mode === 'student'
                    ? 'bg-primary/10'
                    : 'bg-secondary/10'
                  : ''
              )}>
                <Icon className={cn('w-5 h-5', isActive && 'scale-110')} />
              </div>
              <span className={cn(
                'text-[10px] font-medium',
                isActive ? 'font-semibold' : ''
              )}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
