import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Dish } from '../types';
import { useTheme, Spacing, BorderRadius, Typography } from '../utils/theme';
import { getDishImage } from '../utils/images';

interface DishCardProps {
  dish: Dish;
  onPress: () => void;
}

export const DishCard: React.FC<DishCardProps> = ({ dish, onPress }) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Image source={getDishImage(dish.image)} style={styles.image} />
      <View style={styles.content}>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
          {dish.name}
        </Text>
        <Text style={[styles.description, { color: colors.textSecondary }]} numberOfLines={2}>
          {dish.description}
        </Text>
        <Text style={[styles.price, { color: colors.primary }]}>
          R$ {dish.price.toFixed(2).replace('.', ',')}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
    marginBottom: Spacing.md,
    borderWidth: 1,
  },
  image: {
    width: '100%',
    height: 160,
    backgroundColor: '#E5E5E5',
  },
  content: {
    padding: Spacing.md,
  },
  name: {
    ...Typography.h3,
    marginBottom: Spacing.xs,
  },
  description: {
    ...Typography.caption,
    marginBottom: Spacing.sm,
  },
  price: {
    ...Typography.bodyBold,
  },
});
