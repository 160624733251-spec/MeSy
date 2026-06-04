'use client';

import { useState } from 'react';
import { Star, Clock, Plus, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  name: string;
  category?: string;
  price: number;
  originalPrice?: number;
  rating?: number;
  deliveryTime?: string;
  imageUrl: string;
  badge?: string;
  badgeColor?: 'primary' | 'secondary' | 'accent';
}

export function ProductCard({
  name,
  category,
  price,
  originalPrice,
  rating = 4.5,
  deliveryTime = '30 min',
  imageUrl,
  badge,
  badgeColor = 'primary',
}: ProductCardProps) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const discount = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  return (
    <div className="bg-card rounded-2xl overflow-hidden border border-border card-hover group">
      {/* Image */}
      <div className="relative h-36 bg-muted overflow-hidden">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {badge && (
          <span className={cn(
            'absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full text-white',
            badgeColor === 'primary' && 'bg-primary',
            badgeColor === 'secondary' && 'bg-secondary',
            badgeColor === 'accent' && 'bg-accent text-accent-foreground',
          )}>
            {badge}
          </span>
        )}
        {discount > 0 && (
          <span className="absolute top-2 right-2 text-[10px] font-bold bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full">
            -{discount}%
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-3">
        {category && (
          <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wide mb-1">
            {category}
          </p>
        )}
        <h3 className="font-semibold text-sm text-foreground leading-tight mb-2 line-clamp-2">
          {name}
        </h3>

        {/* Meta */}
        <div className="flex items-center gap-3 mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-accent text-accent" />
            <span className="text-[11px] font-medium">{rating}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span className="text-[11px]">{deliveryTime}</span>
          </div>
        </div>

        {/* Price + Add */}
        <div className="flex items-center justify-between">
          <div>
            <span className="font-bold text-sm text-foreground">₹{price}</span>
            {originalPrice && (
              <span className="text-[11px] text-muted-foreground line-through ml-1.5">
                ₹{originalPrice}
              </span>
            )}
          </div>
          <button
            onClick={handleAdd}
            className={cn(
              'w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300 text-white',
              added
                ? 'bg-secondary scale-95'
                : 'bg-primary hover:bg-primary/90 hover:scale-110 active:scale-95'
            )}
          >
            {added ? (
              <Check className="w-4 h-4" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
