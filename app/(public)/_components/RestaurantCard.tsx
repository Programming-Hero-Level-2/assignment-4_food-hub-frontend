'use client';

import { Card } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Clock } from 'lucide-react';
import { Restaurant } from '@/types';
import { ROUTES } from '@/constants';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg gap-1 p-0 transition-shadow">
      <Link
        href={ROUTES.CUSTOMER.RESTAURANT_DETAILS(
          restaurant.id,
          restaurant.name.toLowerCase().replace(/\s+/g, '-'),
        )}
        scroll={false}
        className="block"
      >
        <div className="relative h-28 w-full overflow-hidden bg-muted">
          <Image
            src={restaurant.image}
            alt={restaurant.name}
            width={400}
            height={300}
            className="w-full h-full object-cover hover:scale-105 transition-transform"
          />
          <div className="absolute top-2 right-2 bg-primary text-white px-2 py-0.5 rounded-full flex items-center gap-1">
            <Star size={14} className="fill-white" />
            <span className="text-xs font-semibold">{restaurant.rating}</span>
          </div>
        </div>
      </Link>

      <div className="p-2">
        <Link
          href={ROUTES.CUSTOMER.RESTAURANT_DETAILS(
            restaurant.id,
            restaurant.name.toLowerCase().replace(/\s+/g, '-'),
          )}
          scroll={false}
        >
          <h3 className="text-lg font-semibold text-foreground hover:text-primary cursor-pointer transition">
            {restaurant.name}
          </h3>
        </Link>

        <p className="text-xs text-muted-foreground mb-2">
          {restaurant.cuisineType} • {restaurant.city}
        </p>

        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
          <div className="flex items-center gap-1">
            <Clock size={14} />
            {restaurant.deliveryTime}m
          </div>
          <div className="text-xs text-muted-foreground">Delivery ৳40</div>
        </div>

        <p className="text-xs text-muted-foreground">
          Min. order: ${restaurant.minOrder}
        </p>
      </div>
    </Card>
  );
}
