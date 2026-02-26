import { mockRestaurants } from '@/mock/mock-data';
import { Star, MapPin, Clock } from 'lucide-react';
import Image from 'next/image';

type RestaurantHeaderProps = {
  restaurantId: string;
};

export const RestaurantHeader = ({ restaurantId }: RestaurantHeaderProps) => {
  const restaurant = mockRestaurants.find((r) => r.id === restaurantId);

  if (!restaurant) {
    return <div>Restaurant not found</div>;
  }

  return (
    <div className="mb-8">
      <div className="relative h-64 w-full overflow-hidden rounded-lg">
        <Image
          src={restaurant.image}
          alt={restaurant.name}
          layout="fill"
          objectFit="cover"
        />
      </div>
      <div className="mt-4">
        <h1 className="text-4xl font-bold">{restaurant.name}</h1>
        <p className="text-muted-foreground mt-2">{restaurant.cuisineType}</p>
        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-primary" />
            <span>{restaurant.rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>{restaurant.address}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{restaurant.deliveryTime}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
