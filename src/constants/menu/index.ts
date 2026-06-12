export { CATEGORIES } from './categories';
export { DISHES } from './dishes';
export type { Dish } from './dishes';
export type { CategoryId } from './categories';

import { DISHES } from './dishes';
import { CategoryId } from './categories';

// Get all dishes for a category
export const getDishesByCategory = (categoryId: CategoryId) =>
  DISHES.filter((d) => d.categoryId === categoryId);

// Get a single dish by id
export const getDishById = (id: string) =>
  DISHES.find((d) => d.id === id) ?? null;

// Get popular dishes
export const getPopularDishes = () =>
  DISHES.filter((d) => d.isPopular);