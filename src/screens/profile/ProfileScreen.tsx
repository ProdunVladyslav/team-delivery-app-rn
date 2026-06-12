import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Switch,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useProfile } from '../../context/ProfileContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Spacing, Fonts } from '../../constants/theme';

export default function ProfileScreen() {
  const { colors, mode, toggleTheme } = useTheme();
  const { profile, updateProfile, isPhoneValid, hasDeliveryAddress } = useProfile();
  const insets = useSafeAreaInsets();

  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [address, setAddress] = useState(profile.address);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setName(profile.name);
    setPhone(profile.phone);
    setAddress(profile.address);
  }, [profile]);

  const handleSave = useCallback(async () => {
    if (!address.trim()) {
      Alert.alert('Адреса обовʼязкова', 'Будь ласка, вкажіть адресу доставки.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      Alert.alert('Невірний телефон', 'Введіть коректний номер телефону (мінімум 10 цифр).');
      return;
    }
    setSaving(true);
    try {
      await updateProfile({ name: name.trim(), phone: phone.trim(), address: address.trim() });
    } finally {
      setSaving(false);
    }
  }, [name, phone, address, updateProfile]);

  const isDirty =
    name.trim() !== profile.name.trim() ||
    phone.trim() !== profile.phone.trim() ||
    address.trim() !== profile.address.trim();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ padding: Spacing.three, paddingBottom: insets.bottom + Spacing.five }}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: Fonts?.sans }]}>
          👤 Профіль
        </Text>

        <Label text="Імʼя" colors={colors} />
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Ваше імʼя"
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, { backgroundColor: colors.inputBg, color: colors.text, fontFamily: Fonts?.sans }]}
        />

        <Label text="Телефон" colors={colors} />
        <TextInput
          value={phone}
          onChangeText={setPhone}
          placeholder="+380..."
          placeholderTextColor={colors.textSecondary}
          keyboardType="phone-pad"
          style={[styles.input, { backgroundColor: colors.inputBg, color: colors.text, fontFamily: Fonts?.sans }]}
        />
        {!isPhoneValid && phone.length > 0 && (
          <Text style={[styles.hint, { color: colors.danger }]}>Мінімум 10 цифр</Text>
        )}

        <Label text="Адреса доставки" colors={colors} />
        <TextInput
          value={address}
          onChangeText={setAddress}
          placeholder="Вулиця, будинок, квартира"
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, { backgroundColor: colors.inputBg, color: colors.text, fontFamily: Fonts?.sans }]}
        />
        {!hasDeliveryAddress && (
          <Text style={[styles.hint, { color: colors.danger }]}>
            ⚠ Без адреси не можна оформити замовлення
          </Text>
        )}

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleSave}
          disabled={saving || !isDirty}
          style={[
            styles.saveBtn,
            { backgroundColor: isDirty && !saving ? colors.accent : colors.backgroundSelected },
          ]}
        >
          {saving ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={[styles.saveText, { color: isDirty ? '#fff' : colors.textSecondary, fontFamily: Fonts?.sans }]}>
              Зберегти
            </Text>
          )}
        </TouchableOpacity>
      </View>

      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: Fonts?.sans }]}>
          🎨 Тема
        </Text>
        <View style={styles.row}>
          <Text style={[styles.themeLabel, { color: colors.text, fontFamily: Fonts?.sans }]}>
            {mode === 'dark' ? 'Темна тема' : 'Світла тема'}
          </Text>
          <Switch
            value={mode === 'dark'}
            onValueChange={toggleTheme}
            trackColor={{ false: colors.border, true: colors.accent + '80' }}
            thumbColor={mode === 'dark' ? colors.accent : colors.backgroundElement}
          />
        </View>
      </View>
    </ScrollView>
  );
}

function Label({ text, colors }: { text: string; colors: any }) {
  return (
    <Text style={[styles.label, { color: colors.textSecondary, fontFamily: Fonts?.sans }]}>
      {text}
    </Text>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: Spacing.three,
    marginBottom: Spacing.three,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: Spacing.three,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: Spacing.one,
    marginTop: Spacing.two,
  },
  input: {
    borderRadius: 12,
    paddingHorizontal: Spacing.three,
    paddingVertical: 12,
    fontSize: 15,
  },
  hint: {
    fontSize: 12,
    marginTop: 4,
  },
  saveBtn: {
    marginTop: Spacing.four,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: {
    fontSize: 16,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  themeLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
});
