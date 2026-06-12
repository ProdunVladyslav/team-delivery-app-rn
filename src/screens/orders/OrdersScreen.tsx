import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useOrders } from '../../context/OrderContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Spacing, Fonts } from '../../constants/theme';

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('uk-UA', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function OrdersScreen() {
  const { colors } = useTheme();
  const { orders } = useOrders();
  const insets = useSafeAreaInsets();

  if (orders.length === 0) {
    return (
      <View style={[styles.emptyState, { backgroundColor: colors.background }]}>
        <Text style={{ fontSize: 48, marginBottom: Spacing.three }}>📋</Text>
        <Text style={[styles.emptyTitle, { color: colors.text, fontFamily: Fonts?.sans }]}>
          Немає замовлень
        </Text>
        <Text style={[styles.emptySubtitle, { color: colors.textSecondary, fontFamily: Fonts?.sans }]}>
          Ваші замовлення зʼявляться тут
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingBottom: insets.bottom }]}>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingTop: Spacing.three, paddingBottom: Spacing.five }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.headerRow}>
              <Text style={[styles.date, { color: colors.textSecondary, fontFamily: Fonts?.sans }]}>
                {formatDate(item.createdAt)}
              </Text>
              <Text style={[styles.total, { color: colors.accent, fontFamily: Fonts?.sans }]}>
                {item.total} ₴
              </Text>
            </View>
            <Text style={[styles.address, { color: colors.text, fontFamily: Fonts?.sans }]}>
              📍 {item.deliveryAddress}
            </Text>
            <Text style={[styles.items, { color: colors.textSecondary, fontFamily: Fonts?.sans }]}>
              {item.itemCount} {item.itemCount === 1 ? 'позиція' : item.itemCount < 5 ? 'позиції' : 'позицій'}
            </Text>
          </View>
        )}
      />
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
  card: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: Spacing.three,
    marginBottom: Spacing.three,
    marginHorizontal: Spacing.three,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.two,
  },
  date: {
    fontSize: 13,
  },
  total: {
    fontSize: 18,
    fontWeight: '800',
  },
  address: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: Spacing.one,
  },
  items: {
    fontSize: 13,
  },
});
