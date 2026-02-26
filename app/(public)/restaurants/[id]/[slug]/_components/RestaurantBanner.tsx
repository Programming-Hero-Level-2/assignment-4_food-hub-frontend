import { mockRestaurants } from '@/mock/mock-data';
import { Star, MapPin, Clock, ChevronRight, Bike } from 'lucide-react';
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';

type RestaurantBannerProps = {
  restaurantId: string;
};

export const RestaurantBanner = ({ restaurantId }: RestaurantBannerProps) => {
  const restaurant = mockRestaurants.find((r) => r.id === restaurantId);

  if (!restaurant) {
    return <div>Restaurant not found</div>;
  }

  return (
    <div className="mb-6">
      {/* Banner Image */}
      <div className="relative h-52 w-full overflow-hidden rounded-xl">
        <Image
          src={restaurant.image}
          alt={restaurant.name}
          layout="fill"
          objectFit="cover"
          className="object-center"
        />
      </div>

      {/* Restaurant Info Below Banner */}
      <div className="mt-4 space-y-1.5">
        {/* Name + Logo */}
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-2xl font-bold text-foreground">
            {restaurant.name}
          </h1>
          <div className="relative w-12 h-12 rounded-lg overflow-hidden border shrink-0">
            <Image
              src={restaurant.image}
              alt={`${restaurant.name} logo`}
              layout="fill"
              objectFit="cover"
            />
          </div>
        </div>

        {/* Address */}
        <div className="flex items-start gap-1.5 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{restaurant.address}</span>
        </div>

        {/* Cuisine */}
        <p className="text-sm text-muted-foreground pl-5.5">
          {restaurant.cuisine}
        </p>

        {/* Delivery Info */}
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground pl-5.5">
          <Bike className="w-4 h-4" />
          <span>
            Delivery <span className="font-semibold text-foreground">৳40</span>
            {' – '}
            <span className="font-semibold text-foreground">৳60</span>
          </span>
          <Separator orientation="vertical" className="h-4 mx-1" />
          <Clock className="w-4 h-4" />
          <span>{restaurant.deliveryTime}</span>
        </div>

        {/* Rating + Reviews */}
        <div className="flex items-center gap-2 pt-0.5">
          <div className="flex items-center gap-1.5 bg-green-500 text-white rounded-lg px-2.5 py-1">
            <Star className="w-3.5 h-3.5 fill-white" />
            <span className="font-bold text-sm leading-none">
              {restaurant.rating}
            </span>
          </div>
          <span className="text-sm text-muted-foreground">(17 Ratings)</span>
          <button className="flex items-center gap-0.5 text-sm text-primary font-semibold hover:underline">
            <span>See reviews</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
