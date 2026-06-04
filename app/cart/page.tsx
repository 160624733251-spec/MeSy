'use client';

import { TopNav } from '@/components/navigation/top-nav';
import { BottomNav } from '@/components/navigation/bottom-nav';
import { ShoppingCart, Plus, Minus, Trash2, Tag, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  imageUrl: string;
}

const initialItems: CartItem[] = [
  { id: '1', name: 'A4 Ruled Notebook (200 pages)', price: 45, qty: 2, imageUrl: 'https://images.pexels.com/photos/733857/pexels-photo-733857.jpeg?w=200' },
  { id: '2', name: 'Cheese Maggi', price: 75, qty: 1, imageUrl: 'https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?w=200' },
];

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>(initialItems);
  const [coupon, setCoupon] = useState('');

  const updateQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => item.id === id ? { ...item, qty: item.qty + delta } : item)
        .filter((item) => item.qty > 0)
    );
  };

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const deliveryFee = subtotal > 299 ? 0 : 29;
  const discount = 0;
  const total = subtotal + deliveryFee - discount;

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <main className="pb-32 max-w-lg mx-auto px-4 pt-4">
        <h1 className="font-bold text-2xl text-foreground mb-4">Your Cart</h1>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
              <ShoppingCart className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="font-bold text-xl mb-2 text-foreground">Cart is empty</h2>
            <p className="text-muted-foreground text-sm mb-6">Add some items to get started</p>
            <Link href="/" className="gradient-primary text-white px-6 py-3 rounded-2xl font-bold">
              Start Shopping
            </Link>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="space-y-3 mb-4">
              {items.map((item) => (
                <div key={item.id} className="bg-card rounded-2xl border border-border p-3 flex gap-3">
                  <img src={item.imageUrl} alt={item.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-foreground leading-tight mb-1 line-clamp-2">{item.name}</p>
                    <p className="font-bold text-primary text-sm">₹{item.price}</p>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex items-center gap-2 bg-muted rounded-xl p-1">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        className="w-7 h-7 rounded-lg bg-background flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                      >
                        {item.qty === 1 ? <Trash2 className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}
                      </button>
                      <span className="w-6 text-center text-sm font-bold">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.id, 1)}
                        className="w-7 h-7 rounded-lg bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-xs text-muted-foreground font-medium">₹{item.price * item.qty}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Coupon */}
            <div className="bg-card rounded-2xl border border-border p-3 mb-4 flex gap-2">
              <Tag className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <input
                type="text"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                placeholder="Enter coupon code"
                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button className={cn(
                'text-xs font-bold px-3 py-1.5 rounded-lg transition-colors',
                coupon ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
              )}>
                Apply
              </button>
            </div>

            {/* Order Summary */}
            <div className="bg-card rounded-2xl border border-border p-4 mb-4">
              <h2 className="font-bold text-sm text-foreground mb-3">Order Summary</h2>
              <div className="space-y-2.5">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal ({items.reduce((s, i) => s + i.qty, 0)} items)</span>
                  <span className="font-medium">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery Fee</span>
                  <span className={cn('font-medium', deliveryFee === 0 && 'text-secondary')}>
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Discount</span>
                    <span className="font-medium text-secondary">-₹{discount}</span>
                  </div>
                )}
                {subtotal < 299 && (
                  <p className="text-[11px] text-accent text-right" style={{ color: 'hsl(38 92% 40%)' }}>
                    Add ₹{299 - subtotal} more for free delivery
                  </p>
                )}
                <div className="border-t border-border pt-2.5 flex justify-between">
                  <span className="font-bold text-sm text-foreground">Total</span>
                  <span className="font-bold text-base text-foreground">₹{total}</span>
                </div>
              </div>
            </div>
          </>
        )}
      </main>

      {/* Sticky Checkout */}
      {items.length > 0 && (
        <div className="fixed bottom-16 left-0 right-0 bg-background/95 backdrop-blur-xl border-t border-border p-4">
          <div className="max-w-lg mx-auto">
            <button className="w-full py-4 gradient-primary text-white rounded-2xl font-bold flex items-center justify-between px-5 shadow-lg shadow-primary/20">
              <span>Place Order</span>
              <div className="flex items-center gap-2">
                <span>₹{total}</span>
                <ChevronRight className="w-5 h-5" />
              </div>
            </button>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
