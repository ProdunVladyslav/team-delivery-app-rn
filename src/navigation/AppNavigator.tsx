import { createDrawerNavigator } from '@react-navigation/drawer';
import { useTheme } from '../context/ThemeContext';
import CustomDrawer from '../components/CustomDrawer';
import MenuNavigator from './MenuNavigator';
import CartScreen from '../screens/cart/CartScreen';
import OrdersScreen from '../screens/orders/OrdersScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';

const Drawer = createDrawerNavigator();

export default function AppNavigator() {
  const { colors } = useTheme();

  return (
    <Drawer.Navigator
        drawerContent={(props) => <CustomDrawer {...props} />}
        screenOptions={{
            drawerStyle:             { backgroundColor: colors.backgroundElement },
            drawerLabelStyle:        { color: colors.text },
            drawerActiveTintColor:   colors.accent,
            drawerInactiveTintColor: colors.textSecondary,
            headerStyle:             { backgroundColor: colors.backgroundElement },
            headerTintColor:         colors.text,
            sceneStyle:              { backgroundColor: colors.background },
        }}
    >
      <Drawer.Screen
        name="menu"
        component={MenuNavigator}
        options={{ drawerLabel: 'Меню', headerShown: false }}
      />
      <Drawer.Screen name="cart" component={CartScreen} options={{ drawerLabel: 'Кошик' }} />
      <Drawer.Screen name="orders" component={OrdersScreen} options={{ drawerLabel: 'Історія' }} />
      <Drawer.Screen name="profile" component={ProfileScreen} options={{ drawerLabel: 'Профіль' }} />
    </Drawer.Navigator>
  );
}