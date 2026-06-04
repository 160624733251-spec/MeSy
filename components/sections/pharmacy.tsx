'use client';

import { Heart } from 'lucide-react';
import { ProductCard } from '@/components/product-card';

const products = [
  { name: 'Paracetamol 500mg (10 tabs)', price: 28, rating: 4.8, deliveryTime: '20 min', imageUrl: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?w=400', badge: 'OTC' },
  { name: 'Bandage & First Aid Kit', price: 149, originalPrice: 199, rating: 4.6, deliveryTime: '25 min', imageUrl: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?w=400' },
  { name: 'Hand Sanitizer 100ml', price: 65, originalPrice: 95, rating: 4.5, deliveryTime: '20 min', imageUrl: 'https://images.pexels.com/photos/3993212/pexels-photo-3993212.jpeg?w=400', badge: 'Popular' },
  { name: 'Antacid Tablets (20 tabs)', price: 45, rating: 4.4, deliveryTime: '20 min', imageUrl: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?w=400' },
  { name: 'Vitamin C Effervescent', price: 125, originalPrice: 180, rating: 4.7, deliveryTime: '25 min', imageUrl: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?w=400', badge: 'Health' },
  { name: 'Face Mask (Pack of 5)', price: 89, rating: 4.3, deliveryTime: '20 min', imageUrl: 'https://images.pexels.com/photos/3957987/pexels-photo-3957987.jpeg?w=400' },
];

export function PharmacySection() {
  return (
    <section className="mb-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-xl bg-destructive/10 flex items-center justify-center">
          <Heart className="w-4 h-4 text-destructive" />
        </div>
        <div>
          <h2 className="font-bold text-lg text-foreground">Pharmacy</h2>
          <p className="text-xs text-muted-foreground">OTC medicines & health care</p>
        </div>
        <a href="/categories/pharmacy" className="ml-auto text-xs font-semibold text-primary hover:underline">See all</a>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {products.map((p) => (
          <ProductCard key={p.name} {...p} category="Pharmacy" />
        ))}
      </div>
    </section>
  );
}
