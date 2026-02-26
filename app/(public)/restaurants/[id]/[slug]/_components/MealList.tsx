import { mockCategories, mockMeals } from '@/mock/mock-data';
import { Card } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

const DISCOUNT = 0.1;

export const MealCard = ({ meal }: { meal: (typeof mockMeals)[0] }) => {
  const originalPrice = meal.price / (1 - DISCOUNT);

  return (
    <Card className="flex flex-row gap-3 p-3 h-[152px] cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
      {/* Left: image */}
      <div className="relative w-24 h-full shrink-0 rounded-md overflow-hidden">
        <Image src={meal.image} alt={meal.name} fill className="object-cover" />
      </div>
      {/* Right: content */}
      <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
        <div>
          <h3 className="font-semibold text-sm leading-snug line-clamp-2">
            {meal.name}
          </h3>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
            {meal.description}
          </p>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm">
                ৳{meal.price.toFixed(2)}
              </span>
              <span className="text-xs text-muted-foreground line-through">
                ৳{originalPrice.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="w-3 h-3 rounded-full bg-primary flex items-center justify-center shrink-0">
                <svg
                  className="w-2 h-2 text-white"
                  viewBox="0 0 10 10"
                  fill="currentColor"
                >
                  <path
                    d="M1.5 5l2.5 2.5 5-5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="text-xs text-primary font-medium">10% off</span>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="text-primary hover:text-primary/80 hover:bg-primary/10 font-semibold h-8 px-3"
          >
            Add
          </Button>
        </div>
      </div>
    </Card>
  );
};

export const MealList = () => {
  const mealsByCategory = mockMeals.reduce(
    (acc, meal) => {
      if (!acc[meal.categoryId]) {
        acc[meal.categoryId] = [];
      }
      acc[meal.categoryId].push(meal);
      return acc;
    },
    {} as Record<string, typeof mockMeals>,
  );

  const categories = mockCategories.filter((cat) => mealsByCategory[cat.id]);

  return (
    <div>
      {categories.map((cat) => (
        <div key={cat.id} className="mb-8">
          <h2 className="text-2xl font-bold mb-4">{cat.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mealsByCategory[cat.id].map((meal) => (
              <MealCard key={meal.id} meal={meal} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
