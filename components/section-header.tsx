'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  href?: string;
  iconColor?: string;
}

export function SectionHeader({ title, subtitle, href, iconColor }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className={cn('font-bold text-lg', iconColor || 'text-foreground')}>{title}</h2>
        {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className="text-xs font-semibold text-primary hover:underline"
        >
          See all
        </Link>
      )}
    </div>
  );
}
