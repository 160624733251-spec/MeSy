'use client';

import { TopNav } from '@/components/navigation/top-nav';
import { BottomNav } from '@/components/navigation/bottom-nav';
import { Package, Clock, CheckCircle, Truck, ChevronRight, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const orders = [
  {
    id: 'ORD-A1B2C3D4E5',
    date: 'Today, 2:30 PM',
    status: 'out_for_delivery',
    total: 234,
    items: ['A4 Ruled Notebook', 'Ballpoint Pens Set'],
    itemCount: 3,
  },
  {
    id: 'ORD-F6G7H8I9J0',
    date: 'Yesterday, 11:15 AM',
    status: 'delivered',
    total: 175,
    items: ['Cheese Maggi', 'Cold Coffee'],
    itemCount: 2,
  },
  {
    id: 'ORD-K1L2M3N4O5',
    date: '3 days ago',
    status: 'delivered',
    total: 450,
    items: ['Scientific Calculator'],
    itemCount: 1,
  },
  {
    id: 'ORD-P6Q7R8S9T0',
    date: '1 week ago',
    status: 'cancelled',
    total: 99,
    items: ['Veg Burger', 'French Fries'],
    itemCount: 2,
  },
];

const statusConfig = {
  pending: { label: 'Pending', icon: Clock, color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
  confirmed: { label: 'Confirmed', icon: CheckCircle, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  preparing: { label: 'Preparing', icon: Package, color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-900/20' },
  out_for_delivery: { label: 'Out for Delivery', icon: Truck, color: 'text-primary', bg: 'bg-primary/5' },
  delivered: { label: 'Delivered', icon: CheckCircle, color: 'text-secondary', bg: 'bg-secondary/5' },
  cancelled: { label: 'Cancelled', icon: AlertCircle, color: 'text-destructive', bg: 'bg-destructive/5' },
};

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <main className="pb-24 max-w-lg mx-auto px-4 pt-4">
        <h1 className="font-bold text-2xl text-foreground mb-4">My Orders</h1>

        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
              <Package className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="font-bold text-xl mb-2">No orders yet</h2>
            <p className="text-muted-foreground text-sm mb-6">Start shopping to see your orders here</p>
            <Link href="/" className="gradient-primary text-white px-6 py-3 rounded-2xl font-bold">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => {
              const config = statusConfig[order.status as keyof typeof statusConfig];
              const StatusIcon = config.icon;
              return (
                <div key={order.id} className="bg-card rounded-2xl border border-border p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-mono text-xs text-muted-foreground mb-0.5">{order.id}</p>
                      <p className="text-xs text-muted-foreground">{order.date}</p>
                    </div>
                    <span className={cn('flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full', config.bg, config.color)}>
                      <StatusIcon className="w-3 h-3" />
                      {config.label}
                    </span>
                  </div>

                  <div className="mb-3">
                    <p className="text-sm text-foreground font-medium">
                      {order.items.slice(0, 2).join(', ')}
                      {order.itemCount > 2 && ` +${order.itemCount - 2} more`}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">{order.itemCount} item{order.itemCount > 1 ? 's' : ''}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="font-bold text-base text-foreground">₹{order.total}</p>
                    <div className="flex gap-2">
                      {order.status === 'delivered' && (
                        <button className="text-xs font-semibold text-primary border border-primary/30 px-3 py-1.5 rounded-xl hover:bg-primary/5 transition-colors">
                          Reorder
                        </button>
                      )}
                      <button className="flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors">
                        Details <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
      <BottomNav />
    </div>
  );
}
