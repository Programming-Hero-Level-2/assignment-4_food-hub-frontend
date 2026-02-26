'use client';

import { PaginationWrapper } from '@/components/shared/ui/Pagination';
import { Card } from '@/components/ui/card';
import { mockRestaurants } from '@/mock/mock-data';
import { useState } from 'react';
import RestaurantCard from '../RestaurantCard';

export const AllRestaurants = () => {
  const [page, setPage] = useState(1);
  const totalPages = 5;
  const isLoading = false; // This would come from a hook or props in a real app

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6 text-foreground">
        All Restaurants
      </h2>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="h-80 bg-muted animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {mockRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      )}

      <div className="mt-8">
        <PaginationWrapper
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </section>
  );
};

AllRestaurants.displayName = 'AllRestaurants';
