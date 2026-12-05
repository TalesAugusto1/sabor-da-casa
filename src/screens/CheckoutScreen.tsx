import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme, Spacing, BorderRadius, Typography } from '../utils/theme';
import { safeHaptics as Haptics } from '../utils/haptics';
import { Button } from '../components/Button';
import { CartItem, Order } from '../types';
import { cartService } from '../services/cartService';
import { orderService } from '../services/orderService';

export const CheckoutScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [address, setAddress] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card' | 'cash'>('pix');
  const [changeFor, setChangeFor] = useState<string>('');
  const [couponCode, setCouponCode] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    const items = await cartService.getCart();
    setCartItems(items);
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((sum, item) => sum + item.totalPrice, 0);
  };

  const deliveryFee = deliveryMethod === 'delivery' ? 8.00 : 0;
  const subtotal = calculateSubtotal();
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = async () => {
    // On web, provide default address if empty for testing
    let finalAddress = address.trim();
    if (deliveryMethod === 'delivery' && finalAddress === '') {
      finalAddress = 'Endereço padrão (web)';
    }

    if (paymentMethod === 'cash' && changeFor.trim() !== '') {
      const changeAmount = parseFloat(changeFor.replace(',', '.'));
      if (isNaN(changeAmount) || changeAmount < total) {
        console.log('Invalid change amount');
        return;
      }
    }

    setLoading(true);
    Haptics.impactAsync('medium');

    await new Promise((resolve) => setTimeout(resolve, 1500));

    const order: Order = {
      id: Date.now().toString(),
      items: cartItems,
      subtotal,
      deliveryFee,
      total,
      address: deliveryMethod === 'delivery' ? finalAddress : undefined,
      deliveryMethod,
      paymentMethod,
      changeFor: paymentMethod === 'cash' && changeFor ? parseFloat(changeFor.replace(',', '.')) : undefined,
      couponCode: couponCode.trim() || undefined,
      status: 'received',
      createdAt: new Date(),
      estimatedDeliveryTime: new Date(Date.now() + 45 * 60 * 1000),
    };
    
    console.log('Placing order:', order.id, 'Total:', order.total);

    await orderService.saveOrder(order);
    await cartService.clearCart();

    setLoading(false);
    Haptics.notificationAsync('success');

    navigation.reset({
      index: 0,
      routes: [
        { name: 'Home' },
        { name: 'OrderTracking', params: { orderId: order.id } },
      ],
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>Finalizar pedido</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Método de entrega</Text>
          <View style={styles.optionsRow}>
            <TouchableOpacity
              style={[
                styles.optionCard,
                {
                  backgroundColor: deliveryMethod === 'delivery' ? colors.primary + '20' : colors.surface,
                  borderColor: deliveryMethod === 'delivery' ? colors.primary : colors.border,
                },
              ]}
              onPress={() => {
                Haptics.impactAsync('light');
                setDeliveryMethod('delivery');
              }}
            >
              <MaterialIcons
                name="delivery-dining"
                size={32}
                color={deliveryMethod === 'delivery' ? colors.primary : colors.textSecondary}
              />
              <Text
                style={[
                  styles.optionText,
                  {
                    color: deliveryMethod === 'delivery' ? colors.primary : colors.text,
                    fontWeight: deliveryMethod === 'delivery' ? '600' : '400',
                  },
                ]}
              >
                Entrega
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.optionCard,
                {
                  backgroundColor: deliveryMethod === 'pickup' ? colors.primary + '20' : colors.surface,
                  borderColor: deliveryMethod === 'pickup' ? colors.primary : colors.border,
                },
              ]}
              onPress={() => {
                Haptics.impactAsync('light');
                setDeliveryMethod('pickup');
              }}
            >
              <MaterialIcons
                name="store"
                size={32}
                color={deliveryMethod === 'pickup' ? colors.primary : colors.textSecondary}
              />
              <Text
                style={[
                  styles.optionText,
                  {
                    color: deliveryMethod === 'pickup' ? colors.primary : colors.text,
                    fontWeight: deliveryMethod === 'pickup' ? '600' : '400',
                  },
                ]}
              >
                Retirada
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {deliveryMethod === 'delivery' && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Endereço de entrega</Text>
            <TextInput
              style={[
                styles.input,
                { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border },
              ]}
              placeholder="Rua, número, bairro, cidade..."
              placeholderTextColor={colors.textSecondary}
              value={address}
              onChangeText={setAddress}
              multiline
            />
          </View>
        )}

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Forma de pagamento</Text>
          <TouchableOpacity
            style={[
              styles.paymentOption,
              {
                backgroundColor: paymentMethod === 'pix' ? colors.primary + '20' : colors.surface,
                borderColor: paymentMethod === 'pix' ? colors.primary : colors.border,
              },
            ]}
            onPress={() => {
              Haptics.impactAsync('light');
              setPaymentMethod('pix');
            }}
          >
            <MaterialIcons
              name="qr-code"
              size={24}
              color={paymentMethod === 'pix' ? colors.primary : colors.textSecondary}
            />
            <Text
              style={[
                styles.paymentText,
                {
                  color: paymentMethod === 'pix' ? colors.primary : colors.text,
                  fontWeight: paymentMethod === 'pix' ? '600' : '400',
                },
              ]}
            >
              Pix
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.paymentOption,
              {
                backgroundColor: paymentMethod === 'card' ? colors.primary + '20' : colors.surface,
                borderColor: paymentMethod === 'card' ? colors.primary : colors.border,
              },
            ]}
            onPress={() => {
              Haptics.impactAsync('light');
              setPaymentMethod('card');
            }}
          >
            <MaterialIcons
              name="credit-card"
              size={24}
              color={paymentMethod === 'card' ? colors.primary : colors.textSecondary}
            />
            <Text
              style={[
                styles.paymentText,
                {
                  color: paymentMethod === 'card' ? colors.primary : colors.text,
                  fontWeight: paymentMethod === 'card' ? '600' : '400',
                },
              ]}
            >
              Cartão na entrega
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.paymentOption,
              {
                backgroundColor: paymentMethod === 'cash' ? colors.primary + '20' : colors.surface,
                borderColor: paymentMethod === 'cash' ? colors.primary : colors.border,
              },
            ]}
            onPress={() => {
              Haptics.impactAsync('light');
              setPaymentMethod('cash');
            }}
          >
            <MaterialIcons
              name="money"
              size={24}
              color={paymentMethod === 'cash' ? colors.primary : colors.textSecondary}
            />
            <Text
              style={[
                styles.paymentText,
                {
                  color: paymentMethod === 'cash' ? colors.primary : colors.text,
                  fontWeight: paymentMethod === 'cash' ? '600' : '400',
                },
              ]}
            >
              Dinheiro
            </Text>
          </TouchableOpacity>

          {paymentMethod === 'cash' && (
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.surface,
                  color: colors.text,
                  borderColor: colors.border,
                  marginTop: Spacing.md,
                },
              ]}
              placeholder="Troco para quanto? (opcional)"
              placeholderTextColor={colors.textSecondary}
              value={changeFor}
              onChangeText={setChangeFor}
              keyboardType="decimal-pad"
            />
          )}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Cupom de desconto</Text>
          <TextInput
            style={[
              styles.input,
              { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border },
            ]}
            placeholder="Digite o código do cupom"
            placeholderTextColor={colors.textSecondary}
            value={couponCode}
            onChangeText={setCouponCode}
            autoCapitalize="characters"
          />
        </View>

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
              {deliveryFee === 0 ? 'Grátis' : `R$ ${deliveryFee.toFixed(2).replace('.', ',')}`}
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
        <Button title="Confirmar pedido" onPress={handlePlaceOrder} loading={loading} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  },
  backButton: {
    marginRight: Spacing.md,
  },
  title: {
    ...Typography.h2,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.h3,
    marginBottom: Spacing.md,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  optionCard: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    alignItems: 'center',
  },
  optionText: {
    ...Typography.body,
    marginTop: Spacing.sm,
  },
  input: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    ...Typography.body,
    minHeight: 56,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    marginBottom: Spacing.sm,
  },
  paymentText: {
    ...Typography.body,
    marginLeft: Spacing.md,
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
