'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { ReactNode } from 'react';

type FoodHubCarouselProps<T> = {
  items: T[];
  renderItem: (item: T) => ReactNode;
  containerClassName?: string;
  itemClassName?: string;
  withNavigation?: boolean;
};

export function FoodHubCarousel<T>({
  items,
  renderItem,
  containerClassName = 'w-full',
  itemClassName,
  withNavigation = true,
}: FoodHubCarouselProps<T>) {
  return (
    <div className="relative">
      <Carousel
        opts={{
          align: 'start',
        }}
        className={containerClassName}
      >
        <CarouselContent>
          {items.map((item, index) => (
            <CarouselItem key={index} className={itemClassName}>
              {renderItem(item)}
            </CarouselItem>
          ))}
        </CarouselContent>
        {withNavigation && (
          <>
            <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5" />
            <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5" />
          </>
        )}
      </Carousel>
    </div>
  );
}
