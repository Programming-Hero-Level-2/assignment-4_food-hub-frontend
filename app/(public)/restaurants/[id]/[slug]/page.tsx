import { MealList } from './_components/MealList';
import { MenuNavigation } from './_components/MenuNavigation';
import { RestaurantBanner } from './_components/RestaurantBanner';
import { RestaurantCart } from './_components/RestaurantCart';

const RestaurantDetailsPage = async ({
  params,
}: {
  params: { id: string; slug: string };
}) => {
  const param = await params;
  return (
    <div className="flex gap-8 items-start">
      {/* Left: Banner + Menu Navigation + Meal List */}
      <div className="flex-1">
        <RestaurantBanner restaurantId={param.id} />
        <MenuNavigation />
        <MealList />
      </div>
      {/* Right: Cart */}
      <div className="w-80 shrink-0 sticky top-20">
        <RestaurantCart />
      </div>
    </div>
  );
};

export default RestaurantDetailsPage;
