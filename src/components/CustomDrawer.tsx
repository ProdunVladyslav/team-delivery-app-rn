import { DrawerContentScrollView, DrawerItemList, DrawerContentComponentProps } from '@react-navigation/drawer';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useProfile } from '../context/ProfileContext';
import { Spacing, Fonts } from '../constants/theme';

export default function CustomDrawer(props: DrawerContentComponentProps) {
  const { colors } = useTheme();
  const { profile, hasDeliveryAddress } = useProfile();

  return (
    <View style={{ flex: 1, backgroundColor: colors.backgroundElement }}>

      {/* Header */}
      <View style={[
        styles.header,
        {
          backgroundColor: colors.card,
          borderBottomColor: colors.border,
        }
      ]}>
        <View style={[styles.avatar, { borderColor: colors.accent, backgroundColor: colors.accentLight, alignItems: 'center', justifyContent: 'center' }]}>
          <Text style={{ fontSize: 28 }}>🍕</Text>
        </View>
        <Text style={[styles.username, { color: colors.text, fontFamily: Fonts?.sans }]}>
          {profile.name || 'Food Delivery'}
        </Text>
        <Text style={[styles.email, { color: colors.textSecondary, fontFamily: Fonts?.sans }]}>
          {hasDeliveryAddress ? profile.address : 'Додайте адресу в профілі'}
        </Text>
      </View>

      {/* Nav items */}
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{ paddingTop: Spacing.two }}
      >
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      {/* Footer */}
      <View style={[
        styles.footer,
        {
          borderTopColor: colors.border,
          backgroundColor: colors.backgroundElement,
        }
      ]}>
        <TouchableOpacity
          style={[styles.logoutButton, { backgroundColor: colors.dangerLight }]}
          onPress={() => console.log('logout')}
        >
          <Text style={{ color: colors.danger, fontFamily: Fonts?.sans, fontWeight: '600' }}>
            Log out
          </Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 60,
    paddingBottom: Spacing.four,
    paddingHorizontal: Spacing.three,
    borderBottomWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    gap: Spacing.one,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    marginBottom: Spacing.two,
    borderWidth: 2,
  },
  username: {
    fontSize: 16,
    fontWeight: '600',
  },
  email: {
    fontSize: 13,
  },
  footer: {
    padding: Spacing.three,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  logoutButton: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: 8,
    alignItems: 'center',
  },
});