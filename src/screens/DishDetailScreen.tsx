import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme, Spacing, BorderRadius, Typography } from '../utils/theme';
import { getDishImage } from '../utils/images';
import { safeHaptics as Haptics } from '../utils/haptics';
import { Button } from '../components/Button';
import { Dish, CartItem } from '../types';
import { cartService } from '../services/cartService';

export const DishDetailScreen = ({ route, navigation }: any) => {
  const { dish } = route.params as { dish: Dish };
  const { colors } = useTheme();
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedOptions, setSelectedOptions] = useState<{ [key: string]: string }>({});
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [notes, setNotes] = useState<string>('');
  const [currentPrice, setCurrentPrice] = useState<number>(dish.price);

  useEffect(() => {
    if (dish.options) {
      const defaultOptions: { [key: string]: string } = {};
      dish.options.forEach((option) => {
        if (option.required && option.choices.length > 0) {
          defaultOptions[option.id] = option.choices[0].id;
        }
      });
      setSelectedOptions(defaultOptions);
    }
  }, [dish]);

  useEffect(() => {
    let price = dish.price;

    if (dish.options) {
      dish.options.forEach((option) => {
        const selectedChoiceId = selectedOptions[option.id];
        const choice = option.choices.find((c) => c.id === selectedChoiceId);
        if (choice && choice.priceModifier) {
          price += choice.priceModifier;
        }
      });
    }

    if (dish.addons) {
      selectedAddons.forEach((addonId) => {
        const addon = dish.addons!.find((a) => a.id === addonId);
        if (addon) {
          price += addon.price;
        }
      });
    }

    setCurrentPrice(price * quantity);
  }, [selectedOptions, selectedAddons, quantity, dish]);

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1) {
      Haptics.impactAsync('light');
      setQuantity(newQuantity);
    }
  };

  const handleOptionSelect = (optionId: string, choiceId: string) => {
    Haptics.impactAsync('light');
    setSelectedOptions({ ...selectedOptions, [optionId]: choiceId });
  };

  const handleAddonToggle = (addonId: string) => {
    Haptics.impactAsync('light');
    if (selectedAddons.includes(addonId)) {
      setSelectedAddons(selectedAddons.filter((id) => id !== addonId));
    } else {
      setSelectedAddons([...selectedAddons, addonId]);
    }
  };

  const handleAddToCart = async () => {
    const cartItem: CartItem = {
      dish,
      quantity,
      selectedOptions,
      selectedAddons,
      notes: notes.trim() || undefined,
      totalPrice: currentPrice,
    };

    await cartService.addToCart(cartItem);
    Haptics.notificationAsync('success');
    navigation.navigate('Cart');
  };

  const canAddToCart = () => {
    if (!dish.options) return true;
    return dish.options.every((option) => {
      if (option.required) {
        return selectedOptions[option.id] !== undefined;
      }
      return true;
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image
            source={getDishImage(dish.image)}
            style={styles.image}
          />
          <TouchableOpacity
            style={[styles.backButton, { backgroundColor: colors.card }]}
            onPress={() => navigation.goBack()}
          >
            <MaterialIcons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text style={[styles.name, { color: colors.text }]}>{dish.name}</Text>
              <Text style={[styles.description, { color: colors.textSecondary }]}>
                {dish.description}
              </Text>
            </View>
          </View>

          {dish.options && dish.options.length > 0 && (
            <View style={styles.section}>
              {dish.options.map((option) => (
                <View key={option.id} style={styles.optionContainer}>
                  <Text style={[styles.optionTitle, { color: colors.text }]}>
                    {option.name}
                    {option.required && <Text style={{ color: colors.error }}> *</Text>}
                  </Text>
                  {option.choices.map((choice) => (
                    <TouchableOpacity
                      key={choice.id}
                      style={[
                        styles.choiceButton,
                        {
                          backgroundColor:
                            selectedOptions[option.id] === choice.id
                              ? colors.primary + '20'
                              : colors.surface,
                          borderColor:
                            selectedOptions[option.id] === choice.id
                              ? colors.primary
                              : colors.border,
                        },
                      ]}
                      onPress={() => handleOptionSelect(option.id, choice.id)}
                    >
                      <View style={styles.choiceContent}>
                        <Text
                          style={[
                            styles.choiceText,
                            {
                              color:
                                selectedOptions[option.id] === choice.id
                                  ? colors.primary
                                  : colors.text,
                              fontWeight: selectedOptions[option.id] === choice.id ? '600' : '400',
                            },
                          ]}
                        >
                          {choice.label}
                        </Text>
                        {choice.priceModifier && (
                          <Text style={[styles.choicePrice, { color: colors.textSecondary }]}>
                            +R$ {choice.priceModifier.toFixed(2).replace('.', ',')}
                          </Text>
                        )}
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              ))}
            </View>
          )}

          {dish.addons && dish.addons.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Adicionais</Text>
              {dish.addons.map((addon) => (
                <TouchableOpacity
                  key={addon.id}
                  style={[
                    styles.addonButton,
                    {
                      backgroundColor: selectedAddons.includes(addon.id)
                        ? colors.primary + '20'
                        : colors.surface,
                      borderColor: selectedAddons.includes(addon.id)
                        ? colors.primary
                        : colors.border,
                    },
                  ]}
                  onPress={() => handleAddonToggle(addon.id)}
                >
                  <View style={styles.addonContent}>
                    <MaterialIcons
                      name={selectedAddons.includes(addon.id) ? 'check-box' : 'check-box-outline-blank'}
                      size={24}
                      color={selectedAddons.includes(addon.id) ? colors.primary : colors.textSecondary}
                    />
                    <Text
                      style={[
                        styles.addonText,
                        {
                          color: selectedAddons.includes(addon.id) ? colors.primary : colors.text,
                          fontWeight: selectedAddons.includes(addon.id) ? '600' : '400',
                        },
                      ]}
                    >
                      {addon.name}
                    </Text>
                    <Text style={[styles.addonPrice, { color: colors.textSecondary }]}>
                      +R$ {addon.price.toFixed(2).replace('.', ',')}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Observações (opcional)
            </Text>
            <TextInput
              style={[
                styles.notesInput,
                { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border },
              ]}
              placeholder="Ex: Sem cebola, bem passado..."
              placeholderTextColor={colors.textSecondary}
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={3}
            />
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Quantidade</Text>
            <View style={styles.quantityContainer}>
              <TouchableOpacity
                style={[styles.quantityButton, { backgroundColor: colors.surface }]}
                onPress={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
              >
                <MaterialIcons
                  name="remove"
                  size={24}
                  color={quantity <= 1 ? colors.border : colors.text}
                />
              </TouchableOpacity>
              <Text style={[styles.quantityText, { color: colors.text }]}>{quantity}</Text>
              <TouchableOpacity
                style={[styles.quantityButton, { backgroundColor: colors.surface }]}
                onPress={() => handleQuantityChange(1)}
              >
                <MaterialIcons name="add" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Button
          title={`Adicionar · R$ ${currentPrice.toFixed(2).replace('.', ',')}`}
          onPress={handleAddToCart}
          disabled={!canAddToCart()}
        />
      </View>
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
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: '#E5E5E5',
  },
  backButton: {
    position: 'absolute',
    top: Spacing.md,
    left: Spacing.md,
    width: 40,
    height: 40,
    borderRadius: BorderRadius.round,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    padding: Spacing.md,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  headerText: {
    flex: 1,
  },
  name: {
    ...Typography.h2,
    marginBottom: Spacing.sm,
  },
  description: {
    ...Typography.body,
    lineHeight: 24,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.h3,
    marginBottom: Spacing.md,
  },
  optionContainer: {
    marginBottom: Spacing.lg,
  },
  optionTitle: {
    ...Typography.bodyBold,
    marginBottom: Spacing.sm,
  },
  choiceButton: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    borderWidth: 2,
  },
  choiceContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  choiceText: {
    ...Typography.body,
  },
  choicePrice: {
    ...Typography.caption,
  },
  addonButton: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    borderWidth: 2,
  },
  addonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addonText: {
    ...Typography.body,
    flex: 1,
    marginLeft: Spacing.sm,
  },
  addonPrice: {
    ...Typography.caption,
  },
  notesInput: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    ...Typography.body,
    textAlignVertical: 'top',
    minHeight: 80,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButton: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    ...Typography.h2,
    marginHorizontal: Spacing.xl,
    minWidth: 40,
    textAlign: 'center',
  },
  footer: {
    padding: Spacing.md,
    borderTopWidth: 1,
  },
});
