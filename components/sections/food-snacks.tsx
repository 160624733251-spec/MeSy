'use client';

import { UtensilsCrossed } from 'lucide-react';
import { ProductCard } from '@/components/product-card';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const categories = ['All', 'Homemade', 'Indian', 'Fast Food', 'Beverages'];

const allProducts = [
  // Homemade
  { name: 'Veg Sandwich', category: 'Homemade', price: 55, rating: 4.6, deliveryTime: '20 min', imageUrl: 'https://images.pexels.com/photos/1603901/pexels-photo-1603901.jpeg?w=400' },
  { name: 'Cheese Sandwich', category: 'Homemade', price: 75, rating: 4.7, deliveryTime: '20 min', imageUrl: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?w=400', badge: 'Popular' },
  { name: 'Grilled Sandwich', category: 'Homemade', price: 85, originalPrice: 110, rating: 4.8, deliveryTime: '25 min', imageUrl: 'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?w=400' },
  { name: 'Pasta', category: 'Homemade', price: 95, rating: 4.5, deliveryTime: '25 min', imageUrl: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?w=400' },
  { name: 'White Sauce Pasta', category: 'Homemade', price: 110, rating: 4.7, deliveryTime: '25 min', imageUrl: 'https://images.pexels.com/photos/3890137/pexels-photo-3890137.jpeg?w=400', badge: 'Loved' },
  { name: 'Red Sauce Pasta', category: 'Homemade', price: 105, rating: 4.6, deliveryTime: '25 min', imageUrl: 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?w=400' },
  { name: 'Maggi', category: 'Homemade', price: 50, rating: 4.9, deliveryTime: '15 min', imageUrl: 'https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?w=400', badge: 'Classic' },
  { name: 'Cheese Maggi', category: 'Homemade', price: 75, rating: 4.8, deliveryTime: '15 min', imageUrl: 'https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?w=400' },
  { name: 'Veg Noodles', category: 'Homemade', price: 80, rating: 4.5, deliveryTime: '20 min', imageUrl: 'https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg?w=400' },
  // Indian
  { name: 'Chole Bhature', category: 'Indian', price: 120, originalPrice: 150, rating: 4.8, deliveryTime: '30 min', imageUrl: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?w=400', badge: 'Bestseller' },
  { name: 'Rajma Chawal', category: 'Indian', price: 130, rating: 4.7, deliveryTime: '30 min', imageUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?w=400' },
  { name: 'Dal Rice', category: 'Indian', price: 110, originalPrice: 140, rating: 4.6, deliveryTime: '25 min', imageUrl: 'https://images.pexels.com/photos/6260921/pexels-photo-6260921.jpeg?w=400' },
  { name: 'Poha', category: 'Indian', price: 70, rating: 4.5, deliveryTime: '20 min', imageUrl: 'https://images.pexels.com/photos/4553129/pexels-photo-4553129.jpeg?w=400' },
  { name: 'Upma', category: 'Indian', price: 75, rating: 4.4, deliveryTime: '20 min', imageUrl: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?w=400' },
  { name: 'Paratha', category: 'Indian', price: 65, rating: 4.7, deliveryTime: '20 min', imageUrl: 'https://images.pexels.com/photos/7394819/pexels-photo-7394819.jpeg?w=400' },
  // Fast Food
  { name: 'Veg Burger', category: 'Fast Food', price: 99, originalPrice: 130, rating: 4.6, deliveryTime: '25 min', imageUrl: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?w=400', badge: 'Popular' },
  { name: 'Margherita Pizza', category: 'Fast Food', price: 199, originalPrice: 250, rating: 4.7, deliveryTime: '35 min', imageUrl: 'https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg?w=400' },
  { name: 'French Fries', category: 'Fast Food', price: 79, rating: 4.8, deliveryTime: '20 min', imageUrl: 'https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?w=400' },
  { name: 'Paneer Wrap', category: 'Fast Food', price: 115, rating: 4.5, deliveryTime: '25 min', imageUrl: 'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?w=400' },
  { name: 'Steamed Momos (8 pcs)', category: 'Fast Food', price: 89, originalPrice: 110, rating: 4.9, deliveryTime: '20 min', imageUrl: 'https://images.pexels.com/photos/4553081/pexels-photo-4553081.jpeg?w=400', badge: 'Top Rated' },
  // Beverages
  { name: 'Hot Coffee', category: 'Beverages', price: 55, rating: 4.6, deliveryTime: '10 min', imageUrl: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?w=400' },
  { name: 'Cold Coffee', category: 'Beverages', price: 75, rating: 4.8, deliveryTime: '10 min', imageUrl: 'https://images.pexels.com/photos/1458671/pexels-photo-1458671.jpeg?w=400', badge: 'Fav' },
  { name: 'Masala Chai', category: 'Beverages', price: 35, rating: 4.7, deliveryTime: '10 min', imageUrl: 'https://images.pexels.com/photos/1303081/pexels-photo-1303081.jpeg?w=400' },
  { name: 'Green Tea', category: 'Beverages', price: 45, rating: 4.5, deliveryTime: '10 min', imageUrl: 'https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?w=400' },
  { name: 'Energy Drink', category: 'Beverages', price: 95, rating: 4.4, deliveryTime: '15 min', imageUrl: 'https://images.pexels.com/photos/4021984/pexels-photo-4021984.jpeg?w=400' },
];

export function FoodSnacksSection({ compact = false }: { compact?: boolean }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? allProducts
    : allProducts.filter((p) => p.category === activeCategory);

  const displayed = compact ? filtered.slice(0, 6) : filtered;

  return (
    <section className="mb-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-xl bg-accent/20 flex items-center justify-center">
          <UtensilsCrossed className="w-4 h-4 text-accent-foreground" style={{ color: 'hsl(38 92% 40%)' }} />
        </div>
        <div>
          <h2 className="font-bold text-lg text-foreground">Food & Snacks</h2>
          <p className="text-xs text-muted-foreground">Hot meals & quick bites</p>
        </div>
        <a href="/categories/food" className="ml-auto text-xs font-semibold text-primary hover:underline">See all</a>
      </div>

      {/* Category pills */}
      <div className="flex gap-2 mb-4 overflow-x-auto scrollbar-hide pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              'flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200',
              activeCategory === cat
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {displayed.map((p) => (
          <ProductCard key={`${p.name}-${p.category}`} {...p} />
        ))}
      </div>
    </section>
  );
}
