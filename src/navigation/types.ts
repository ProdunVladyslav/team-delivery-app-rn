export type MenuStackParamList = {
  Categories: undefined;
  Dishes: { categoryId: string; categoryName: string };
  DishDetail: { dishId: string; dishName: string };
};

export type DrawerParamList = {
  menu: undefined;
  cart: undefined;
  orders: undefined;
  profile: undefined;
};

export type RootStackParamList = {
  Root: undefined;
};
