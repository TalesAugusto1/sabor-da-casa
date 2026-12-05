import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme, Spacing, BorderRadius, Typography } from '../utils/theme';
import { safeHaptics as Haptics } from '../utils/haptics';
import { getDishImage } from '../utils/images';
import { Button } from '../components/Button';
import { CartItem } from '../types';
import { cartService } from '../services/cartService';

export const CartScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useFocusEffect(
    useCallback(() => {
      loadCart();
    }, [])
  );

  const loadCart = async () => {
    const items = await cartService.getCart();
    setCartItems(items);
  };

  const handleRemoveItem = async (index: number) => {
    Haptics.impactAsync('medium');
    await cartService.removeFromCart(index);
    await loadCart();
  };

  const handleUpdateQuantity = async (index: number, delta: number) => {
    const item = cartItems[index];
    const newQuantity = item.quantity + delta;
    
    if (newQuantity <= 0) {
      handleRemoveItem(index);
      return;
    }

    Haptics.impactAsync('light');
    const updatedItem = {
      ...item,
      quantity: newQuantity,
      totalPrice: cartService.calculateItemTotal({...item, quantity: newQuantity}),
    };
    await cartService.updateCartItem(index, updatedItem);
    await loadCart();
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((sum, item) => sum + item.totalPrice, 0);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    navigation.navigate('Checkout');
  };

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Carrinho</Text>
        </View>
        <View style={styles.emptyContainer}>
          <MaterialIcons name="shopping-cart" size={80} color={colors.border} />
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            Seu carrinho está vazio
          </Text>
          <Button title="Ver cardápio" onPress={() => navigation.navigate('Home')} style={styles.emptyButton} />
        </View>
      </SafeAreaView>
    );
  }

  const subtotal = calculateSubtotal();
  const deliveryFee = 8.00;
  const total = subtotal + deliveryFee;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Carrinho</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {cartItems.map((item, index) => (
          <View
            key={index}
            style={[styles.cartItem, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Image
              source={getDishImage(item.dish.image)}
              style={styles.itemImage}
            />
            <View style={styles.itemContent}>
              <View style={styles.itemHeader}>
                <Text style={[styles.itemName, { color: colors.text }]} numberOfLines={1}>
                  {item.dish.name}
                </Text>
                <TouchableOpacity onPress={() => handleRemoveItem(index)}>
                  <MaterialIcons name="delete" size={20} color={colors.error} />
                </TouchableOpacity>
              </View>

              {Object.keys(item.selectedOptions).length > 0 && (
                <View style={styles.itemDetails}>
                  {item.dish.options?.map((option) => {
                    const selectedChoiceId = item.selectedOptions[option.id];
                    const choice = option.choices.find((c) => c.id === selectedChoiceId);
                    if (choice) {
                      return (
                        <Text
                          key={option.id}
                          style={[styles.itemDetailText, { color: colors.textSecondary }]}
                        >
                          {option.name}: {choice.label}
                        </Text>
                      );
                    }
                    return null;
                  })}
                </View>
              )}

              {item.selectedAddons.length > 0 && (
                <View style={styles.itemDetails}>
                  {item.selectedAddons.map((addonId) => {
                    const addon = item.dish.addons?.find((a) => a.id === addonId);
                    if (addon) {
                      return (
                        <Text
                          key={addonId}
                          style={[styles.itemDetailText, { color: colors.textSecondary }]}
                        >
                          + {addon.name}
                        </Text>
                      );
                    }
                    return null;
                  })}
                </View>
              )}

              {item.notes && (
                <Text style={[styles.itemNotes, { color: colors.textSecondary }]}>
                  Obs: {item.notes}
                </Text>
              )}

              <View style={styles.itemFooter}>
                <View style={styles.quantityControls}>
                  <TouchableOpacity
                    style={[styles.quantityButton, { backgroundColor: colors.surface }]}
                    onPress={() => handleUpdateQuantity(index, -1)}
                  >
                    <MaterialIcons name="remove" size={18} color={colors.text} />
                  </TouchableOpacity>
                  <Text style={[styles.quantityText, { color: colors.text }]}>{item.quantity}</Text>
                  <TouchableOpacity
                    style={[styles.quantityButton, { backgroundColor: colors.surface }]}
                    onPress={() => handleUpdateQuantity(index, 1)}
                  >
                    <MaterialIcons name="add" size={18} color={colors.text} />
                  </TouchableOpacity>
                </View>
                <Text style={[styles.itemPrice, { color: colors.primary }]}>
                  R$ {item.totalPrice.toFixed(2).replace('.', ',')}
                </Text>
              </View>
            </View>
          </View>
        ))}

        <View style={[styles.summary, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Subtotal</Text>
            <Text style={[styles.summaryValue, { color: colors.text }]}>
              R$ {subtotal.toFixed(2).replace('.', ',')}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Taxa de entrega</Text>
            <Text style={[styles.summaryValue, { color: colors.text }]}>
              R$ {deliveryFee.toFixed(2).replace('.', ',')}
            </Text>
          </View>
          <View style={[styles.summaryDivider, { backgroundColor: colors.border }]} />
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryTotal, { color: colors.text }]}>Total</Text>
            <Text style={[styles.summaryTotal, { color: colors.primary }]}>
              R$ {total.toFixed(2).replace('.', ',')}
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Button title="Ir para pagamento" onPress={handleCheckout} loading={loading} />
      </View>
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  emptyText: {
    ...Typography.h3,
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  emptyButton: {
    minWidth: 200,
  },
  cartItem: {
    flexDirection: 'row',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.sm,
    backgroundColor: '#E5E5E5',
  },
  itemContent: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.xs,
  },
  itemName: {
    ...Typography.bodyBold,
    flex: 1,
    marginRight: Spacing.sm,
  },
  itemDetails: {
    marginTop: Spacing.xs,
  },
  itemDetailText: {
    ...Typography.small,
  },
  itemNotes: {
    ...Typography.small,
    fontStyle: 'italic',
    marginTop: Spacing.xs,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    ...Typography.bodyBold,
    marginHorizontal: Spacing.md,
    minWidth: 20,
    textAlign: 'center',
  },
  itemPrice: {
    ...Typography.bodyBold,
  },
  summary: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginVertical: Spacing.md,
    borderWidth: 1,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  summaryLabel: {
    ...Typography.body,
  },
  summaryValue: {
    ...Typography.body,
  },
  summaryDivider: {
    height: 1,
    marginVertical: Spacing.sm,
  },
  summaryTotal: {
    ...Typography.h3,
  },
  footer: {
    padding: Spacing.md,
    borderTopWidth: 1,
  },
});
