/**
 * restaurant.api.ts
 *
 * Data-fetching layer for the restaurant detail page.
 * All functions are async so they can be swapped 1-for-1 with real fetch() calls
 * when a backend is available — no component changes needed.
 *
 * Pattern:
 *   const restaurant = await getRestaurant(id);
 *   // → replace with: fetch(`/api/restaurants/${id}`)
 */

import { mockCategories, mockMeals, mockRestaurants } from '@/mock/mock-data';
import type { Category, Meal, Restaurant } from '@/types';

// ─── Restaurant ───────────────────────────────────────────────────────────────

export async function getRestaurant(
  restaurantId: string,
): Promise<Restaurant | null> {
  // TODO: replace with → const res = await fetch(`/api/restaurants/${restaurantId}`);
  return mockRestaurants.find((r) => r.id === restaurantId) ?? null;
}

// ─── Categories ───────────────────────────────────────────────────────────────

export async function getCategoriesByRestaurant(
  restaurantId: string,
): Promise<Category[]> {
  // TODO: replace with → const res = await fetch(`/api/restaurants/${restaurantId}/categories`);
  return mockCategories.filter((c) => c.restaurantId === restaurantId);
}

// ─── Meals ────────────────────────────────────────────────────────────────────

export async function getMealsByRestaurant(
  restaurantId: string,
): Promise<Meal[]> {
  // TODO: replace with → const res = await fetch(`/api/restaurants/${restaurantId}/meals`);
  return mockMeals.filter((m) => m.restaurantId === restaurantId);
}

// ─── Derived / Grouped ────────────────────────────────────────────────────────

export type CategoryWithMeals = {
  category: Category;
  meals: Meal[];
};

/**
 * Returns categories that have at least one meal, each paired with their meals.
 * Ordering follows the mockCategories array (or future API ordering).
 */
export async function getCategoriesWithMeals(
  restaurantId: string,
): Promise<CategoryWithMeals[]> {
  const [categories, meals] = await Promise.all([
    getCategoriesByRestaurant(restaurantId),
    getMealsByRestaurant(restaurantId),
  ]);

  const mealsByCategory = meals.reduce<Record<string, Meal[]>>((acc, meal) => {
    if (!acc[meal.categoryId]) acc[meal.categoryId] = [];
    acc[meal.categoryId].push(meal);
    return acc;
  }, {});

  return categories
    .filter((cat) => mealsByCategory[cat.id]?.length)
    .map((cat) => ({ category: cat, meals: mealsByCategory[cat.id] }));
}
