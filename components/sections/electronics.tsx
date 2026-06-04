'use client';

import { Smartphone } from 'lucide-react';
import { ProductCard } from '@/components/product-card';

const products = [
  { name: 'Type-C Fast Charger 20W', price: 299, originalPrice: 499, rating: 4.6, deliveryTime: '30 min', imageUrl: 'https://images.pexels.com/photos/4526407/pexels-photo-4526407.jpeg?w=400', badge: 'Hot' },
  { name: 'Wireless Earbuds TWS', price: 999, originalPrice: 1599, rating: 4.4, deliveryTime: '40 min', imageUrl: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?w=400', badge: '-37%' },
  { name: 'Power Bank 10000mAh', price: 799, originalPrice: 1199, rating: 4.7, deliveryTime: '40 min', imageUrl: 'https://images.pexels.com/photos/4526414/pexels-photo-4526414.jpeg?w=400', badge: 'Best' },
  { name: 'Phone Stand Holder', price: 149, rating: 4.3, deliveryTime: '25 min', imageUrl: 'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?w=400' },
  { name: 'Micro USB Cable 2m', price: 129, originalPrice: 199, rating: 4.2, deliveryTime: '25 min', imageUrl: 'https://images.pexels.com/photos/4526421/pexels-photo-4526421.jpeg?w=400' },
  { name: 'Smart Watch Fitness Band', price: 1499, originalPrice: 2499, rating: 4.5, deliveryTime: '45 min', imageUrl: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?w=400' },
];

export function ElectronicsSection() {
  return (
    <section className="mb-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center">
          <Smartphone className="w-4 h-4 text-primary" />
        </div>
        <div>
          <h2 className="font-bold text-lg text-foreground">Electronics</h2>
          <p className="text-xs text-muted-foreground">Gadgets & accessories</p>
        </div>
        <a href="/categories/electronics" className="ml-auto text-xs font-semibold text-primary hover:underline">See all</a>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {products.map((p) => (
          <ProductCard key={p.name} {...p} category="Electronics" />
        ))}
      </div>
    </section>
  );
}
