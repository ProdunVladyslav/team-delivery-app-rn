import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MenuStackParamList } from './types';

import CategoriesScreen from '../screens/menu/CategoriesScreen';
import DishesScreen from '../screens/menu/DishesScreen';
import DishDetailScreen from '../screens/menu/DishDetailScreen';

const Stack = createNativeStackNavigator<MenuStackParamList>();

export default function MenuNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Categories" component={CategoriesScreen} />
      <Stack.Screen name="Dishes" component={DishesScreen} />
      <Stack.Screen name="DishDetail" component={DishDetailScreen} />
    </Stack.Navigator>
  );
}