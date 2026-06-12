import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../context/ThemeContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getDishesByCategory, Dish } from '../../constants/menu';
import { MenuStackParamList } from '../../navigation/types';
import { Spacing, Fonts } from '../../constants/theme';
import MenuHeader from '../../components/MenuHeader';

const { width } = Dimensions.get('window');

type NavigationProp = NativeStackNavigationProp<MenuStackParamList, 'Dishes'>;

export default function DishesScreen() {
  const { colors } = useTheme();
  const route = useRoute<any>();
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();

  const { categoryId, categoryName } = route.params ?? {};
  const dishes = getDishesByCategory(categoryId);

  const renderItem = ({ item }: { item: Dish }) => (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() =>
        navigation.navigate('DishDetail', {
          dishId: item.id,
          dishName: item.name,
        })
      }
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <Image
        source={{ uri: item.image }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.text, fontFamily: Fonts?.sans }]}>
          {item.name}
        </Text>
        <Text
          style={[styles.description, { color: colors.textSecondary, fontFamily: Fonts?.sans }]}
          numberOfLines={2}
        >
          {item.description}
        </Text>
        <Text style={[styles.price, { color: colors.accent, fontFamily: Fonts?.sans }]}>
          {item.price} ₴
        </Text>
        {item.isVegetarian && (
          <View style={[styles.badge, { backgroundColor: colors.success + '20' }]}>
            <Text style={[styles.badgeText, { color: colors.success }]}>Вега</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingBottom: insets.bottom }]}>
      <MenuHeader title={categoryName || 'Страви'} canGoBack />
      <FlatList
        data={dishes}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: Spacing.three,
    paddingBottom: Spacing.five,
  },
  card: {
    flexDirection: 'row',
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: Spacing.three,
    overflow: 'hidden',
  },
  image: {
    width: 120,
    height: 120,
  },
  info: {
    flex: 1,
    padding: Spacing.three,
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: Spacing.one,
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: Spacing.two,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
  },
  badge: {
    position: 'absolute',
    top: Spacing.three,
    right: Spacing.three,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
});
