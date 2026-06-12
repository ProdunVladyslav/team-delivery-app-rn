import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { Spacing, Fonts } from '../constants/theme';
import { DrawerParamList } from '../navigation/types';

interface MenuHeaderProps {
  title: string;
  canGoBack?: boolean;
}

export default function MenuHeader({ title, canGoBack }: MenuHeaderProps) {
  const { colors } = useTheme();
  const { totalCount } = useCart();
  const navigation = useNavigation<NavigationProp<DrawerParamList>>();
  const insets = useSafeAreaInsets();

  return (
    <View style={[
      styles.container,
      {
        paddingTop: insets.top + Spacing.two,
        backgroundColor: colors.backgroundElement,
        borderBottomColor: colors.border,
      }
    ]}>

      {/* Left — back button or empty */}
      <View style={styles.side}>
        {canGoBack && (
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={[styles.iconButton, { backgroundColor: colors.inputBg }]}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={{ color: colors.text, fontSize: 18 }}>←</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Center — title */}
      <Text
        numberOfLines={1}
        style={[styles.title, { color: colors.text, fontFamily: Fonts?.sans }]}
      >
        {title}
      </Text>

      {/* Right — cart badge */}
      <View style={styles.side}>
        <TouchableOpacity
          style={[styles.iconButton, { backgroundColor: colors.inputBg }]}
          onPress={() => navigation.navigate('cart')}
        >
          <Text style={{ fontSize: 18 }}>🛒</Text>
          {totalCount > 0 && (
            <View style={[styles.badge, { backgroundColor: colors.accent }]}>
              <Text style={styles.badgeText}>{totalCount > 99 ? '99+' : totalCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.three,
    paddingBottom: Spacing.three,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  side: {
    width: 44,
    alignItems: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '600',
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
});