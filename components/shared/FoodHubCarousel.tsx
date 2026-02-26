'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { type CarouselApi } from '@/components/ui/carousel';
import { ReactNode, useCallback, useEffect, useState } from 'react';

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
  const [api, setApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollState = useCallback((api: CarouselApi) => {
    if (!api) return;
    setCanScrollPrev(api.canScrollPrev());
    setCanScrollNext(api.canScrollNext());
  }, []);

  useEffect(() => {
    if (!api) return;
    updateScrollState(api);
    api.on('select', () => updateScrollState(api));
    api.on('reInit', () => updateScrollState(api));
  }, [api, updateScrollState]);

  const showNavigation = withNavigation && (canScrollPrev || canScrollNext);

  return (
    <div className={showNavigation ? 'relative px-6' : 'relative'}>
      <Carousel
        setApi={setApi}
        opts={{ align: 'start' }}
        className={containerClassName}
      >
        <CarouselContent>
          {items.map((item, index) => (
            <CarouselItem key={index} className={itemClassName}>
              {renderItem(item)}
            </CarouselItem>
          ))}
        </CarouselContent>
        {showNavigation && (
          <>
            <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5" />
            <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5" />
          </>
        )}
      </Carousel>
    </div>
  );
}
