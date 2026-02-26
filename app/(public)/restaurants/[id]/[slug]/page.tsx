import { notFound } from 'next/navigation';
import { getRestaurant, getCategoriesWithMeals } from './_lib/restaurant.api';
import { CartProvider } from './_context/CartContext';
import { RestaurantBanner } from './_components/RestaurantBanner';
import { MenuNavigation } from './_components/MenuNavigation';
import { MealList } from './_components/MealList';
import { RestaurantCart } from './_components/RestaurantCart';
import { MobileCartDrawer } from './_components/MobileCartDrawer';

const RestaurantDetailsPage = async ({
  params,
}: {
  params: { id: string; slug: string };
}) => {
  const { id } = await params;

  // ── Data fetching (swap these for real fetch() calls when API is ready) ──
  const [restaurant, categoriesWithMeals] = await Promise.all([
    getRestaurant(id),
    getCategoriesWithMeals(id),
  ]);

  if (!restaurant) notFound();

  return (
    // CartProvider shares cart state between sidebar, mobile bar & meal cards
    <CartProvider>
      <div className="flex gap-8 items-start pb-24 lg:pb-0">
        {/* Left: main content */}
        <div className="flex-1 min-w-0">
          <RestaurantBanner restaurant={restaurant} />
          <MenuNavigation categoriesWithMeals={categoriesWithMeals} />
          <MealList categoriesWithMeals={categoriesWithMeals} />
        </div>
        {/* Right: cart — desktop only */}
        <div className="hidden lg:block w-80 shrink-0 sticky top-20">
          <RestaurantCart />
        </div>
      </div>

      {/* Mobile sticky cart bar + slide-up drawer */}
      <MobileCartDrawer />
    </CartProvider>
  );
};

export default RestaurantDetailsPage;
