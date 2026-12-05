import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme, Spacing, BorderRadius, Typography } from '../utils/theme';
import { getDishImage } from '../utils/images';
import { dishes, categories } from '../data/dishes';
import { DishCard } from '../components/DishCard';
import { Dish } from '../types';

export const HomeScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const featuredDishes = dishes.filter((dish) => dish.featured);

  const filteredDishes = dishes.filter((dish) => {
    const matchesCategory = selectedCategory === 'all' || dish.category === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dish.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleDishPress = (dish: Dish) => {
    navigation.navigate('DishDetail', { dish });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Bem-vindo ao
            </Text>
            <Text style={[styles.title, { color: colors.text }]}>Sabor da Casa</Text>
            <Text style={[styles.demo, { color: colors.secondary }]}>· DEMO ·</Text>
          </View>
        </View>

        <View style={[styles.searchContainer, { backgroundColor: colors.surface }]}>
          <MaterialIcons name="search" size={24} color={colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Buscar pratos..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
          contentContainerStyle={styles.categoriesContent}
        >
          <TouchableOpacity
            style={[
              styles.categoryChip,
              {
                backgroundColor: selectedCategory === 'all' ? colors.primary : colors.surface,
              },
            ]}
            onPress={() => setSelectedCategory('all')}
          >
            <Text
              style={[
                styles.categoryText,
                {
                  color: selectedCategory === 'all' ? '#FFFFFF' : colors.text,
                  fontWeight: selectedCategory === 'all' ? '600' : '400',
                },
              ]}
            >
              Todos
            </Text>
          </TouchableOpacity>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryChip,
                {
                  backgroundColor:
                    selectedCategory === category.id ? colors.primary : colors.surface,
                },
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Text
                style={[
                  styles.categoryText,
                  {
                    color: selectedCategory === category.id ? '#FFFFFF' : colors.text,
                    fontWeight: selectedCategory === category.id ? '600' : '400',
                  },
                ]}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {searchQuery === '' && selectedCategory === 'all' && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Destaques</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.featuredContent}
            >
              {featuredDishes.map((dish) => (
                <TouchableOpacity
                  key={dish.id}
                  style={[styles.featuredCard, { backgroundColor: colors.card, borderColor: colors.border }]}
                  onPress={() => handleDishPress(dish)}
                  activeOpacity={0.7}
                >
                  <Image
                    source={getDishImage(dish.image)}
                    style={styles.featuredImage}
                  />
                  <View style={styles.featuredContent}>
                    <Text style={[styles.featuredName, { color: colors.text }]} numberOfLines={1}>
                      {dish.name}
                    </Text>
                    <Text style={[styles.featuredPrice, { color: colors.primary }]}>
                      R$ {dish.price.toFixed(2).replace('.', ',')}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {searchQuery ? 'Resultados' : selectedCategory === 'all' ? 'Cardápio' : 'Pratos'}
          </Text>
          {filteredDishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} onPress={() => handleDishPress(dish)} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  subtitle: {
    ...Typography.caption,
  },
  title: {
    ...Typography.h1,
  },
  demo: {
    ...Typography.caption,
    fontWeight: '700',
    letterSpacing: 2,
    marginTop: Spacing.xs,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
  },
  searchInput: {
    flex: 1,
    marginLeft: Spacing.sm,
    ...Typography.body,
  },
  categoriesContainer: {
    marginBottom: Spacing.md,
  },
  categoriesContent: {
    paddingHorizontal: Spacing.md,
  },
  categoryChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    marginRight: Spacing.sm,
  },
  categoryText: {
    ...Typography.caption,
  },
  section: {
    paddingHorizontal: Spacing.md,
    marginTop: Spacing.md,
  },
  sectionTitle: {
    ...Typography.h2,
    marginBottom: Spacing.md,
  },
  featuredContent: {
    paddingRight: Spacing.md,
  },
  featuredCard: {
    width: 200,
    marginRight: Spacing.md,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
  },
  featuredImage: {
    width: '100%',
    height: 140,
    backgroundColor: '#E5E5E5',
  },
  featuredName: {
    ...Typography.bodyBold,
  },
  featuredPrice: {
    ...Typography.bodyBold,
    marginTop: Spacing.xs,
  },
});
