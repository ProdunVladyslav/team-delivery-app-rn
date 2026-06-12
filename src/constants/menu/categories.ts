export const CATEGORIES = [
  {
    id: 'pizza',
    name: 'Піца',
    emoji: '🍕',
    description: 'Класична італійська піца з хрусткою скоринкою',
  },
  {
    id: 'burgers',
    name: 'Бургери',
    emoji: '🍔',
    description: 'Соковиті бургери з домашніми булочками',
  },
  {
    id: 'drinks',
    name: 'Напої',
    emoji: '🥤',
    description: 'Освіжаючі напої та коктейлі',
  },
  {
    id: 'desserts',
    name: 'Десерти',
    emoji: '🍰',
    description: 'Солодкі десерти від шеф-кондитера',
  },
  {
    id: 'salads',
    name: 'Салати',
    emoji: '🥗',
    description: 'Свіжі та легкі салати',
  },
] as const;

export type CategoryId = typeof CATEGORIES[number]['id'];