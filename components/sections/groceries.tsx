'use client';

import { ShoppingBasket } from 'lucide-react';
import { ProductCard } from '@/components/product-card';

const products = [
  { name: 'Fresh Tomatoes 500g', price: 35, originalPrice: 50, rating: 4.5, deliveryTime: '20 min', imageUrl: 'https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?w=400', badge: 'Fresh' },
  { name: 'Amul Full Cream Milk 1L', price: 62, rating: 4.7, deliveryTime: '15 min', imageUrl: 'https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?w=400' },
  { name: 'Basmati Rice 5kg', price: 450, originalPrice: 550, rating: 4.6, deliveryTime: '30 min', imageUrl: 'https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg?w=400', badge: '-18%' },
  { name: 'Aashirvaad Atta 5kg', price: 220, originalPrice: 280, rating: 4.5, deliveryTime: '30 min', imageUrl: 'https://images.pexels.com/photos/1537169/pexels-photo-1537169.jpeg?w=400' },
  { name: 'Sunflower Cooking Oil 1L', price: 145, rating: 4.3, deliveryTime: '25 min', imageUrl: 'https://images.pexels.com/photos/1435706/pexels-photo-1435706.jpeg?w=400' },
  { name: 'Bananas (1 dozen)', price: 48, originalPrice: 60, rating: 4.8, deliveryTime: '20 min', imageUrl: 'https://images.pexels.com/photos/1093038/pexels-photo-1093038.jpeg?w=400', badge: 'Fresh' },
];

export function GroceriesSection() {
  return (
    <section className="mb-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-xl bg-secondary/10 flex items-center justify-center">
          <ShoppingBasket className="w-4 h-4 text-secondary" />
        </div>
        <div>
          <h2 className="font-bold text-lg text-foreground">Groceries</h2>
          <p className="text-xs text-muted-foreground">Fresh & packaged goods</p>
        </div>
        <a href="/categories/groceries" className="ml-auto text-xs font-semibold text-primary hover:underline">See all</a>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {products.map((p) => (
          <ProductCard key={p.name} {...p} category="Grocery" />
        ))}
      </div>
    </section>
  );
}
