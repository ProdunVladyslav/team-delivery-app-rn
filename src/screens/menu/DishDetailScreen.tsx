import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getDishById } from '../../constants/menu';
import { Spacing, Fonts } from '../../constants/theme';
import MenuHeader from '../../components/MenuHeader';

const { height } = Dimensions.get('window');

export default function DishDetailScreen() {
  const { colors } = useTheme();
  const { addItem, getItemQuantity, updateQuantity } = useCart();
  const route = useRoute<any>();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const { dishId } = route.params ?? {};
  const dish = getDishById(dishId);

  const existingQty = getItemQuantity(dishId);
  const [quantity, setQuantity] = useState(existingQty > 0 ? existingQty : 1);

  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const handleAdd = useCallback(() => {
    if (!dish) return;
    if (existingQty > 0) {
      updateQuantity(dish.id, quantity);
    } else {
      addItem(dish, quantity);
    }
    navigation.goBack();
  }, [dish, existingQty, quantity, addItem, updateQuantity, navigation]);

  if (!dish) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
        <MenuHeader title="Деталі" canGoBack />
        <Text style={{ color: colors.text }}>Страву не знайдено</Text>
      </View>
    );
  }

  const totalPrice = dish.price * quantity;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <MenuHeader title={dish.name} canGoBack />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      >
        <Image
          source={{ uri: dish.image }}
          style={[styles.heroImage, { height: height * 0.35 }]}
          resizeMode="cover"
        />

        <View style={styles.content}>
          <Text style={[styles.name, { color: colors.text, fontFamily: Fonts?.sans }]}>
            {dish.name}
          </Text>

          <View style={styles.row}>
            <Text style={[styles.rating, { color: colors.accent, fontFamily: Fonts?.sans }]}>
              ★ 4.8
            </Text>
            {dish.isVegetarian && (
              <View style={[styles.badge, { backgroundColor: colors.success + '20' }]}>
                <Text style={[styles.badgeText, { color: colors.success }]}>Вегетаріанське</Text>
              </View>
            )}
            {dish.isPopular && (
              <View style={[styles.badge, { backgroundColor: colors.accentLight }]}>
                <Text style={[styles.badgeText, { color: colors.accent }]}>Популярне</Text>
              </View>
            )}
          </View>

          <Text style={[styles.description, { color: colors.textSecondary, fontFamily: Fonts?.sans }]}>
            {dish.description}
          </Text>

          <View style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <InfoRow label="Склад" value={dish.description} colors={colors} />
            <InfoRow label="Калорійність" value="~ 450 ккал" colors={colors} />
            <InfoRow label="Вага" value="~ 350 г" colors={colors} />
            <InfoRow label="Ціна" value={`${dish.price} ₴`} colors={colors} isLast />
          </View>
        </View>
      </ScrollView>

      <Animated.View
        style={[
          styles.bottomBar,
          {
            backgroundColor: colors.backgroundElement,
            borderColor: colors.border,
            paddingBottom: Math.max(insets.bottom, Spacing.three),
            opacity: fadeAnim,
          },
        ]}
      >
        <View style={styles.stepper}>
          <TouchableOpacity
            style={[styles.stepperButton, { backgroundColor: colors.inputBg }]}
            onPress={() => setQuantity((q) => Math.max(1, q - 1))}
          >
            <Text style={{ color: colors.text, fontSize: 20, fontWeight: '700' }}>−</Text>
          </TouchableOpacity>
          <Text style={[styles.quantity, { color: colors.text, fontFamily: Fonts?.sans }]}>
            {quantity}
          </Text>
          <TouchableOpacity
            style={[styles.stepperButton, { backgroundColor: colors.inputBg }]}
            onPress={() => setQuantity((q) => Math.min(99, q + 1))}
          >
            <Text style={{ color: colors.text, fontSize: 20, fontWeight: '700' }}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleAdd}
          style={[styles.addButton, { backgroundColor: colors.accent }]}
        >
          <Text style={[styles.addButtonText, { fontFamily: Fonts?.sans }]}>
            {existingQty > 0 ? 'Оновити кошик' : 'Додати до кошика'} — {totalPrice} ₴
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

function InfoRow({
  label,
  value,
  colors,
  isLast,
}: {
  label: string;
  value: string;
  colors: any;
  isLast?: boolean;
}) {
  return (
    <View style={[styles.infoRow, !isLast && { borderBottomColor: colors.border, borderBottomWidth: StyleSheet.hairlineWidth }]}>
      <Text style={[styles.infoLabel, { color: colors.textSecondary, fontFamily: Fonts?.sans }]}>
        {label}
      </Text>
      <Text style={[styles.infoValue, { color: colors.text, fontFamily: Fonts?.sans }]}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heroImage: {
    width: '100%',
  },
  content: {
    padding: Spacing.three,
  },
  name: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: Spacing.two,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    marginBottom: Spacing.three,
  },
  rating: {
    fontSize: 15,
    fontWeight: '700',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: Spacing.three,
  },
  infoCard: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: Spacing.three,
    overflow: 'hidden',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.three,
  },
  infoLabel: {
    fontSize: 14,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  stepperButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantity: {
    fontSize: 18,
    fontWeight: '700',
    minWidth: 30,
    textAlign: 'center',
  },
  addButton: {
    flex: 1,
    marginLeft: Spacing.three,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
});
