import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../utils/theme';

interface TabButton {
  name: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  label: string;
  onPress: () => void;
}

interface CustomTabBarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
}

export function CustomTabBar({ currentRoute, onNavigate }: CustomTabBarProps) {
  const { colors } = useTheme();

  const tabs: TabButton[] = [
    { name: 'Home', icon: 'home', label: 'Início', onPress: () => onNavigate('Home') },
    { name: 'Cart', icon: 'shopping-cart', label: 'Carrinho', onPress: () => onNavigate('Cart') },
    { name: 'OrderHistory', icon: 'history', label: 'Histórico', onPress: () => onNavigate('OrderHistory') },
    { name: 'Profile', icon: 'person', label: 'Perfil', onPress: () => onNavigate('Profile') },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
      {tabs.map((tab) => {
        const isActive = currentRoute === tab.name;
        const color = isActive ? colors.primary : colors.textSecondary;

        return (
          <TouchableOpacity
            key={tab.name}
            style={styles.tab}
            onPress={tab.onPress}
            activeOpacity={0.7}
          >
            <MaterialIcons name={tab.icon} size={24} color={color} />
            <Text style={[styles.label, { color }]}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingBottom: 8,
    paddingTop: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  label: {
    fontSize: 12,
    marginTop: 4,
  },
});
