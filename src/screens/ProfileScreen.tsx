import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme, Spacing, BorderRadius, Typography } from '../utils/theme';

export const ProfileScreen = ({ navigation }: any) => {
  const { colors, isDark } = useTheme();

  const menuItems = [
    {
      icon: 'person',
      label: 'Meus dados',
      onPress: () => {},
    },
    {
      icon: 'location-on',
      label: 'Endereços salvos',
      onPress: () => {},
    },
    {
      icon: 'payment',
      label: 'Formas de pagamento',
      onPress: () => {},
    },
    {
      icon: 'notifications',
      label: 'Notificações',
      onPress: () => {},
    },
    {
      icon: 'help',
      label: 'Ajuda e suporte',
      onPress: () => {},
    },
    {
      icon: 'info',
      label: 'Sobre',
      onPress: () => {},
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Perfil</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={[styles.profileCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.avatar, { backgroundColor: colors.primary + '20' }]}>
            <MaterialIcons name="person" size={48} color={colors.primary} />
          </View>
          <Text style={[styles.name, { color: colors.text }]}>Usuário Demo</Text>
          <Text style={[styles.email, { color: colors.textSecondary }]}>demo@sabordacasa.com</Text>
        </View>

        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.darkModeRow}>
            <View style={styles.menuItemContent}>
              <MaterialIcons name="dark-mode" size={24} color={colors.text} />
              <Text style={[styles.menuItemLabel, { color: colors.text }]}>Modo escuro</Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={() => {}}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.menuItem,
                index < menuItems.length - 1 && {
                  borderBottomWidth: 1,
                  borderBottomColor: colors.border,
                },
              ]}
              onPress={item.onPress}
              activeOpacity={0.7}
            >
              <View style={styles.menuItemContent}>
                <MaterialIcons name={item.icon as any} size={24} color={colors.text} />
                <Text style={[styles.menuItemLabel, { color: colors.text }]}>{item.label}</Text>
              </View>
              <MaterialIcons name="chevron-right" size={24} color={colors.textSecondary} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={[styles.demoNotice, { backgroundColor: colors.secondary + '20', borderColor: colors.secondary }]}>
          <MaterialIcons name="info" size={20} color={colors.secondary} />
          <Text style={[styles.demoText, { color: colors.secondary }]}>
            Este é um app de demonstração. Nenhuma informação real é processada.
          </Text>
        </View>

        <Text style={[styles.version, { color: colors.textSecondary }]}>
          Sabor da Casa · v1.0.0 · DEMO
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  },
  title: {
    ...Typography.h1,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },
  profileCard: {
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: BorderRadius.round,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  name: {
    ...Typography.h2,
    marginBottom: Spacing.xs,
  },
  email: {
    ...Typography.body,
  },
  section: {
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  darkModeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemLabel: {
    ...Typography.body,
    marginLeft: Spacing.md,
  },
  demoNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginVertical: Spacing.md,
  },
  demoText: {
    ...Typography.caption,
    flex: 1,
    marginLeft: Spacing.sm,
  },
  version: {
    ...Typography.caption,
    textAlign: 'center',
    marginVertical: Spacing.lg,
  },
});
