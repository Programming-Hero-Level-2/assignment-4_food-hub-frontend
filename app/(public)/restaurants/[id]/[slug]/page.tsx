import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { getRestaurant, getCategoriesWithMeals } from './_lib/restaurant.api';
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
    // Cart state is provided by the global CartProvider in (public)/layout.tsx
    <>
      <div className="flex gap-8 items-start pb-24 lg:pb-0">
        {/* Left: main content */}
        <div className="flex-1 min-w-0">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-sm text-muted-foreground mb-4">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <Link
              href="/restaurants"
              className="hover:text-foreground transition-colors"
            >
              Restaurants
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <span className="text-foreground font-medium truncate">
              {restaurant.name}
            </span>
          </nav>

          <RestaurantBanner restaurant={restaurant} />
          <MenuNavigation categoriesWithMeals={categoriesWithMeals} />
          <MealList categoriesWithMeals={categoriesWithMeals} />
        </div>
        {/* Right: cart — desktop only */}
        <div className="hidden lg:block w-96 shrink-0 sticky top-20">
          <RestaurantCart />
        </div>
      </div>

      {/* Mobile sticky cart bar + slide-up drawer */}
      <MobileCartDrawer />
    </>
  );
};

export default RestaurantDetailsPage;
