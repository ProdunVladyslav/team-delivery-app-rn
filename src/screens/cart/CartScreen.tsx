import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import { useProfile } from '../../context/ProfileContext';
import { useOrders } from '../../context/OrderContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Spacing, Fonts } from '../../constants/theme';

export default function CartScreen() {
  const { colors } = useTheme();
  const { items, totalPrice, updateQuantity, removeItem, clearCart } = useCart();
  const { hasDeliveryAddress, profile } = useProfile();
  const { createOrder } = useOrders();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  const handleCheckout = async () => {
    if (!hasDeliveryAddress) {
      Alert.alert('Адреса не вказана', 'Будь ласка, додайте адресу доставки в профілі перед оформленням замовлення.');
      return;
    }
    try {
      await createOrder(items, totalPrice, profile.address);
      clearCart();
      navigation.navigate('orders');
    } catch (e: any) {
      Alert.alert('Помилка', e.message ?? 'Не вдалося оформити замовлення');
    }
  };

  if (items.length === 0) {
    return (
      <View style={[styles.emptyState, { backgroundColor: colors.background }]}>
        <Text style={{ fontSize: 48, marginBottom: Spacing.three }}>🛒</Text>
        <Text style={[styles.emptyTitle, { color: colors.text, fontFamily: Fonts?.sans }]}>
          Кошик порожній
        </Text>
        <Text style={[styles.emptySubtitle, { color: colors.textSecondary, fontFamily: Fonts?.sans }]}>
          Додайте страви з меню
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingBottom: insets.bottom }]}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.dishId}
        contentContainerStyle={{ paddingTop: Spacing.three, paddingBottom: 180 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Image source={{ uri: item.dishSnapshot.image }} style={styles.thumb} />
            <View style={styles.info}>
              <Text style={[styles.name, { color: colors.text, fontFamily: Fonts?.sans }]}>
                {item.dishSnapshot.name}
              </Text>
              <Text style={[styles.price, { color: colors.accent, fontFamily: Fonts?.sans }]}>
                {item.dishSnapshot.price * item.quantity} ₴
              </Text>
            </View>
            <View style={styles.controls}>
              <TouchableOpacity
                style={[styles.ctrlBtn, { backgroundColor: colors.inputBg }]}
                onPress={() => updateQuantity(item.dishId, item.quantity - 1)}
              >
                <Text style={{ color: colors.text, fontSize: 18 }}>−</Text>
              </TouchableOpacity>
              <Text style={[styles.qty, { color: colors.text, fontFamily: Fonts?.sans }]}>
                {item.quantity}
              </Text>
              <TouchableOpacity
                style={[styles.ctrlBtn, { backgroundColor: colors.inputBg }]}
                onPress={() => updateQuantity(item.dishId, item.quantity + 1)}
              >
                <Text style={{ color: colors.text, fontSize: 18 }}>+</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.ctrlBtn, { backgroundColor: colors.dangerLight, marginLeft: Spacing.two }]}
                onPress={() => removeItem(item.dishId)}
              >
                <Text style={{ color: colors.danger, fontSize: 18 }}>🗑</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <View style={[styles.footer, { backgroundColor: colors.backgroundElement, borderColor: colors.border, paddingBottom: Math.max(insets.bottom, Spacing.three) }]}>
        {!hasDeliveryAddress && (
          <View style={[styles.warning, { backgroundColor: colors.dangerLight }]}>
            <Text style={[styles.warningText, { color: colors.danger, fontFamily: Fonts?.sans }]}>
              ⚠ Додайте адресу доставки в профілі, щоб оформити замовлення
            </Text>
          </View>
        )}
        <View style={styles.totalRow}>
          <Text style={[styles.totalLabel, { color: colors.textSecondary, fontFamily: Fonts?.sans }]}>
            Разом
          </Text>
          <Text style={[styles.totalValue, { color: colors.text, fontFamily: Fonts?.sans }]}>
            {totalPrice} ₴
          </Text>
        </View>
        <TouchableOpacity
          activeOpacity={0.85}
          disabled={!hasDeliveryAddress}
          onPress={handleCheckout}
          style={[
            styles.checkoutBtn,
            { backgroundColor: hasDeliveryAddress ? colors.accent : colors.backgroundSelected },
          ]}
        >
          <Text style={[styles.checkoutText, { fontFamily: Fonts?.sans, color: hasDeliveryAddress ? '#fff' : colors.textSecondary }]}>
            Оформити замовлення
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

  const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: Spacing.one,
  },
  emptySubtitle: {
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    padding: Spacing.three,
    marginBottom: Spacing.three,
    marginHorizontal: Spacing.three,
  },
  thumb: {
    width: 60,
    height: 60,
    borderRadius: 10,
  },
  info: {
    flex: 1,
    marginLeft: Spacing.three,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 2,
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ctrlBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Spacing.two,
  },
  qty: {
    fontSize: 16,
    fontWeight: '700',
    minWidth: 24,
    textAlign: 'center',
    marginLeft: Spacing.two,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.three,
  },
  warning: {
    borderRadius: 10,
    padding: Spacing.three,
    marginBottom: Spacing.three,
  },
  warningText: {
    fontSize: 13,
    fontWeight: '600',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.three,
  },
  totalLabel: {
    fontSize: 16,
  },
  totalValue: {
    fontSize: 22,
    fontWeight: '800',
  },
  checkoutBtn: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkoutText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
