'use client';

import { BookOpen } from 'lucide-react';
import { SectionHeader } from '@/components/section-header';
import { ProductCard } from '@/components/product-card';

const products = [
  { name: 'A4 Ruled Notebook (200 pages)', price: 45, originalPrice: 65, rating: 4.6, deliveryTime: '25 min', imageUrl: 'https://images.pexels.com/photos/733857/pexels-photo-733857.jpeg?w=400', badge: 'Popular' },
  { name: 'Ballpoint Pens Set (10 pcs)', price: 35, originalPrice: 50, rating: 4.4, deliveryTime: '25 min', imageUrl: 'https://images.pexels.com/photos/159751/book-address-book-learning-learn-159751.jpeg?w=400' },
  { name: 'Scientific Calculator', price: 399, originalPrice: 550, rating: 4.7, deliveryTime: '40 min', imageUrl: 'https://images.pexels.com/photos/6238297/pexels-photo-6238297.jpeg?w=400', badge: 'Best Seller' },
  { name: 'Lab Record Book', price: 75, rating: 4.3, deliveryTime: '30 min', imageUrl: 'https://images.pexels.com/photos/4145153/pexels-photo-4145153.jpeg?w=400' },
  { name: 'Drawing Instruments Set', price: 120, originalPrice: 180, rating: 4.5, deliveryTime: '35 min', imageUrl: 'https://images.pexels.com/photos/6238048/pexels-photo-6238048.jpeg?w=400' },
  { name: 'A3 Graph Book', price: 55, rating: 4.2, deliveryTime: '25 min', imageUrl: 'https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg?w=400' },
];

export function AcademicEssentials() {
  return (
    <section className="mb-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center">
          <BookOpen className="w-4 h-4 text-primary" />
        </div>
        <div>
          <h2 className="font-bold text-lg text-foreground">Academic Essentials</h2>
          <p className="text-xs text-muted-foreground">Stationery & study tools</p>
        </div>
        <a href="/categories/academic" className="ml-auto text-xs font-semibold text-primary hover:underline">See all</a>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {products.map((p) => (
          <ProductCard key={p.name} {...p} category="Academic" />
        ))}
      </div>
    </section>
  );
}
