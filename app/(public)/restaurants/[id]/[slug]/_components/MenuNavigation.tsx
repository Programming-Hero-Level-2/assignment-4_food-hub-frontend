'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FoodHubCarousel } from '@/components/shared/FoodHubCarousel';
import { Search } from 'lucide-react';
import type { CategoryWithMeals } from '../_lib/restaurant.api';

type MenuNavigationProps = {
  categoriesWithMeals: CategoryWithMeals[];
};

export const MenuNavigation = ({
  categoriesWithMeals,
}: MenuNavigationProps) => {
  return (
    <div className="sticky top-20 bg-background py-4 z-10 mb-8">
      {/* Desktop: carousel + search side by side | Mobile: stacked */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-3">
        {/* Category carousel */}
        <div className="flex-1 min-w-0">
          <FoodHubCarousel
            items={categoriesWithMeals}
            itemClassName="basis-auto"
            withNavigation={true}
            renderItem={({ category, meals }) => (
              <Button key={category.id} variant="outline" className="shrink-0">
                {category.name} ({meals.length})
              </Button>
            )}
          />
        </div>
        {/* Search */}
        <div className="relative w-full lg:w-64 shrink-0">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={18}
          />
          <Input placeholder="Search in menu..." className="pl-10" />
        </div>
      </div>
    </div>
  );
};
