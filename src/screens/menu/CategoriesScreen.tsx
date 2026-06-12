import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../context/ThemeContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CATEGORIES } from '../../constants/menu';
import { MenuStackParamList } from '../../navigation/types';
import { Spacing, Fonts } from '../../constants/theme';
import MenuHeader from '../../components/MenuHeader';

const { width } = Dimensions.get('window');
const NUM_COLUMNS = 2;
const CARD_MARGIN = Spacing.three;
const CARD_WIDTH = (width - CARD_MARGIN * (NUM_COLUMNS + 1)) / NUM_COLUMNS;

type NavigationProp = NativeStackNavigationProp<MenuStackParamList, 'Categories'>;

export default function CategoriesScreen() {
  const { colors } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();

  const renderItem = ({ item }: { item: typeof CATEGORIES[number] }) => (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() =>
        navigation.navigate('Dishes', {
          categoryId: item.id,
          categoryName: item.name,
        })
      }
      style={[
        styles.card,
        {
          width: CARD_WIDTH,
          backgroundColor: colors.card,
          borderColor: colors.border,
          marginLeft: CARD_MARGIN,
          marginBottom: CARD_MARGIN,
        },
      ]}
    >
      <Text style={styles.emoji}>{item.emoji}</Text>
      <Text style={[styles.name, { color: colors.text, fontFamily: Fonts?.sans }]}>
        {item.name}
      </Text>
      <Text
        style={[styles.description, { color: colors.textSecondary, fontFamily: Fonts?.sans }]}
        numberOfLines={2}
      >
        {item.description}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingBottom: insets.bottom }]}>
      <MenuHeader title="Меню" canGoBack={false} />
      <FlatList
        data={CATEGORIES}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={NUM_COLUMNS}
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
    paddingTop: Spacing.three,
    paddingRight: CARD_MARGIN,
    paddingBottom: Spacing.five,
  },
  card: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: Spacing.three,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 160,
  },
  emoji: {
    fontSize: 40,
    marginBottom: Spacing.two,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: Spacing.one,
  },
  description: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
});
