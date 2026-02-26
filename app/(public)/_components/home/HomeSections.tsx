'use client';

import { FoodHubCarousel } from '@/components/shared/FoodHubCarousel';
import { Card } from '@/components/ui/card';
import { mockRestaurants } from '@/mock/mock-data';
import Image from 'next/image';
import RestaurantCard from '../RestaurantCard';

// Mock cuisine data with images
const CUISINES = [
  {
    id: 1,
    name: 'Italian',
    image:
      'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=300&h=200&fit=crop',
  },
  {
    id: 2,
    name: 'Chinese',
    image:
      'https://images.unsplash.com/photo-1585032226651-759b8d3761e3?w=300&h=200&fit=crop',
  },
  {
    id: 3,
    name: 'Indian',
    image:
      'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=300&h=200&fit=crop',
  },
  {
    id: 4,
    name: 'Japanese',
    image:
      'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300&h=200&fit=crop',
  },
  {
    id: 5,
    name: 'Mexican',
    image:
      'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300&h=200&fit=crop',
  },
  {
    id: 6,
    name: 'Thai',
    image:
      'https://images.unsplash.com/photo-1559314778-0ae0af63d312?w=300&h=200&fit=crop',
  },
  {
    id: 7,
    name: 'American',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop',
  },
  {
    id: 8,
    name: 'Mediterranean',
    image:
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=300&h=200&fit=crop',
  },
];

export const CuisineSection = () => (
  <section className="mb-12">
    <h2 className="text-xl sm:text-2xl font-bold mb-6 text-foreground">
      Explore Cuisines
    </h2>
    <FoodHubCarousel
      items={CUISINES}
      renderItem={(cuisine) => (
        <Card className="overflow-hidden hover:shadow-sm transition-shadow cursor-pointer group p-0">
          <div className="relative h-32 bg-muted overflow-hidden">
            <Image
              fill
              src={cuisine.image}
              alt={cuisine.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <p className="font-semibold text-primary text-sm p-0 pb-2 text-center">
            {cuisine.name}
          </p>
        </Card>
      )}
      itemClassName="basis-1/2 md:basis-1/4 lg:basis-1/6"
    />
  </section>
);

export const FeaturedRestaurantsSection = () => (
  <section className="mb-12">
    <h2 className="text-xl sm:text-2xl font-bold mb-6 text-foreground">
      Featured Restaurants
    </h2>
    <FoodHubCarousel
      items={mockRestaurants.slice(0, 8)}
      renderItem={(restaurant) => <RestaurantCard restaurant={restaurant} />}
      itemClassName="basis-1/2 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
    />
  </section>
);
