'use client';

import { Home } from 'lucide-react';
import { ProductCard } from '@/components/product-card';

const products = [
  { name: 'Plastic Bucket 15L', price: 120, originalPrice: 180, rating: 4.3, deliveryTime: '35 min', imageUrl: 'https://images.pexels.com/photos/4239146/pexels-photo-4239146.jpeg?w=400' },
  { name: 'Cloth Hangers (12 pack)', price: 85, originalPrice: 120, rating: 4.5, deliveryTime: '30 min', imageUrl: 'https://images.pexels.com/photos/6347888/pexels-photo-6347888.jpeg?w=400', badge: 'Popular' },
  { name: 'Laundry Detergent 500g', price: 95, rating: 4.4, deliveryTime: '25 min', imageUrl: 'https://images.pexels.com/photos/4239146/pexels-photo-4239146.jpeg?w=400' },
  { name: 'Floor Mop & Bucket Set', price: 249, originalPrice: 350, rating: 4.2, deliveryTime: '45 min', imageUrl: 'https://images.pexels.com/photos/4107120/pexels-photo-4107120.jpeg?w=400' },
  { name: 'Single Bedsheet Set', price: 349, originalPrice: 499, rating: 4.6, deliveryTime: '40 min', imageUrl: 'https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?w=400', badge: 'Best' },
  { name: 'Toiletry Bag Kit', price: 199, rating: 4.3, deliveryTime: '30 min', imageUrl: 'https://images.pexels.com/photos/3737551/pexels-photo-3737551.jpeg?w=400' },
];

export function HostelEssentials() {
  return (
    <section className="mb-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-xl bg-secondary/10 flex items-center justify-center">
          <Home className="w-4 h-4 text-secondary" />
        </div>
        <div>
          <h2 className="font-bold text-lg text-foreground">Hostel Essentials</h2>
          <p className="text-xs text-muted-foreground">Daily needs for hostel life</p>
        </div>
        <a href="/categories/hostel" className="ml-auto text-xs font-semibold text-primary hover:underline">See all</a>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {products.map((p) => (
          <ProductCard key={p.name} {...p} category="Hostel" />
        ))}
      </div>
    </section>
  );
}
