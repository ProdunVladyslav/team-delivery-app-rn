import { CategoryId } from './categories';

export interface Dish {
  id: string;
  categoryId: CategoryId;
  name: string;
  description: string;
  price: number;
  image: string;
  isPopular?: boolean;
  isVegetarian?: boolean;
}

export const DISHES: Dish[] = [
  {
    id: 'pizza-margherita',
    categoryId: 'pizza',
    name: 'Маргарита',
    description: 'Томатний соус, моцарела, свіжий базилік',
    price: 245,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
    isPopular: true,
    isVegetarian: true,
  },
  {
    id: 'pizza-pepperoni',
    categoryId: 'pizza',
    name: 'Пепероні',
    description: 'Томатний соус, моцарела, пікантна пепероні',
    price: 285,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400',
    isPopular: true,
  },
  {
    id: 'pizza-bbq-chicken',
    categoryId: 'pizza',
    name: 'BBQ Курка',
    description: 'BBQ соус, куряче філе, червона цибуля, моцарела',
    price: 295,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
  },

  {
    id: 'burger-classic',
    categoryId: 'burgers',
    name: 'Класичний',
    description: 'Яловича котлета, салат, томат, цибуля, соус',
    price: 195,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
    isPopular: true,
  },
  {
    id: 'burger-cheese',
    categoryId: 'burgers',
    name: 'Чізбургер',
    description: 'Подвійна котлета, чеддер, мариновані огірки',
    price: 215,
    image: 'https://images.unsplash.com/photo-1550317138-10000687a72b?w=400',
  },
  {
    id: 'burger-crispy-chicken',
    categoryId: 'burgers',
    name: 'Хрустка Курка',
    description: 'Хрустке куряче філе, коул-сло, соус бафало',
    price: 205,
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400',
  },

  {
    id: 'drink-lemonade',
    categoryId: 'drinks',
    name: 'Домашній лимонад',
    description: 'Свіжий лимон, мята, газована вода',
    price: 85,
    image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400',
    isVegetarian: true,
  },
  {
    id: 'drink-cola',
    categoryId: 'drinks',
    name: 'Кола',
    description: 'Coca-Cola 0.33л',
    price: 55,
    image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400',
  },
  {
    id: 'drink-milkshake-vanilla',
    categoryId: 'drinks',
    name: 'Молочний шейк',
    description: 'Ванільне морозиво, молоко, збиті вершки',
    price: 110,
    image: 'https://images.unsplash.com/photo-1568901839119-631418a3910d?w=400',
  },

  {
    id: 'dessert-tiramisu',
    categoryId: 'desserts',
    name: 'Тірамісу',
    description: 'Класичний італійський десерт з маскарпоне',
    price: 135,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400',
    isPopular: true,
  },
  {
    id: 'dessert-cheesecake',
    categoryId: 'desserts',
    name: 'Чізкейк',
    description: 'Ніжний чізкейк з ягідним соусом',
    price: 125,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400',
  },
  {
    id: 'dessert-brownie',
    categoryId: 'desserts',
    name: 'Браунія',
    description: 'Теплий шоколадний браунія з кулькою морозива',
    price: 115,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400',
  },

  {
    id: 'salad-caesar',
    categoryId: 'salads',
    name: 'Цезар',
    description: 'Романо, курка гриль, пармезан, крутони, соус цезар',
    price: 175,
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
    isPopular: true,
  },
  {
    id: 'salad-greek',
    categoryId: 'salads',
    name: 'Грецький',
    description: 'Томати, огірки, маслини, фета, червона цибуля',
    price: 155,
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400',
    isVegetarian: true,
  },
  {
    id: 'salad-tuna',
    categoryId: 'salads',
    name: 'З тунцем',
    description: 'Тунець, яйця, кукурудза, микс салатів',
    price: 185,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
  },
];