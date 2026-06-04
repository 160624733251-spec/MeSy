'use client';

import { AlertTriangle, Zap } from 'lucide-react';
import { SectionHeader } from '@/components/section-header';
import { cn } from '@/lib/utils';

const sosItems = [
  { name: 'Sanitary Pads', icon: '🩹', color: 'bg-pink-50 dark:bg-pink-950/20 border-pink-200 dark:border-pink-800', iconBg: 'bg-pink-100 dark:bg-pink-900/30' },
  { name: 'Medicines', icon: '💊', color: 'bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800', iconBg: 'bg-blue-100 dark:bg-blue-900/30' },
  { name: 'Chargers', icon: '🔌', color: 'bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800', iconBg: 'bg-yellow-100 dark:bg-yellow-900/30' },
  { name: 'Notebooks', icon: '📓', color: 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800', iconBg: 'bg-green-100 dark:bg-green-900/30' },
  { name: 'Water Bottles', icon: '💧', color: 'bg-cyan-50 dark:bg-cyan-950/20 border-cyan-200 dark:border-cyan-800', iconBg: 'bg-cyan-100 dark:bg-cyan-900/30' },
  { name: 'Snacks', icon: '🍫', color: 'bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800', iconBg: 'bg-orange-100 dark:bg-orange-900/30' },
];

export function SosCorner() {
  return (
    <section className="mb-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-xl bg-destructive/10 flex items-center justify-center">
          <AlertTriangle className="w-4 h-4 text-destructive" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-bold text-lg text-foreground">SOS Corner</h2>
            <span className="flex items-center gap-1 text-[10px] font-bold text-destructive bg-destructive/10 px-2 py-0.5 rounded-full">
              <Zap className="w-2.5 h-2.5" /> FAST
            </span>
          </div>
          <p className="text-xs text-muted-foreground">Emergency essentials in minutes</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {sosItems.map((item) => (
          <button
            key={item.name}
            className={cn(
              'flex flex-col items-center gap-2 p-3 rounded-2xl border card-hover',
              item.color
            )}
          >
            <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center text-2xl', item.iconBg)}>
              {item.icon}
            </div>
            <span className="text-xs font-semibold text-foreground text-center leading-tight">
              {item.name}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
