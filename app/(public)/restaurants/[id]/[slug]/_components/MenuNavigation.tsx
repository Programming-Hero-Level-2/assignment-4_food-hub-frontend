'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FoodHubCarousel } from '@/components/shared/FoodHubCarousel';
import { mockCategories, mockMeals } from '@/mock/mock-data';
import { Search } from 'lucide-react';

export const MenuNavigation = () => {
  const categoryCounts = mockMeals.reduce(
    (acc, meal) => {
      acc[meal.categoryId] = (acc[meal.categoryId] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  const categories = mockCategories.filter((cat) => categoryCounts[cat.id]);

  return (
    <div className="sticky top-20 bg-background py-4 z-10 mb-8">
      <div className="flex items-center gap-4">
        <div className="flex-1 min-w-0 px-6">
          <FoodHubCarousel
            items={categories}
            itemClassName="basis-auto"
            withNavigation={true}
            renderItem={(cat) => (
              <Button key={cat.id} variant="outline" className="shrink-0">
                {cat.name} ({categoryCounts[cat.id]})
              </Button>
            )}
          />
        </div>
        <div className="relative w-64 shrink-0">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={20}
          />
          <Input placeholder="Search in menu..." className="pl-10" />
        </div>
      </div>
    </div>
  );
};
