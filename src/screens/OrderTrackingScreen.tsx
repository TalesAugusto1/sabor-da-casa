import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useTheme, Spacing, BorderRadius, Typography } from '../utils/theme';
import { Button } from '../components/Button';
import { Order, OrderStatus } from '../types';
import { orderService } from '../services/orderService';

const statusInfo: Record<
  OrderStatus,
  { label: string; icon: string; description: string }
> = {
  received: {
    label: 'Pedido recebido',
    icon: 'check-circle',
    description: 'Seu pedido foi confirmado',
  },
  preparing: {
    label: 'Em preparo',
    icon: 'restaurant',
    description: 'Estamos preparando seu pedido',
  },
  out_for_delivery: {
    label: 'Saiu para entrega',
    icon: 'delivery-dining',
    description: 'Seu pedido está a caminho',
  },
  delivered: {
    label: 'Entregue',
    icon: 'done-all',
    description: 'Pedido entregue com sucesso',
  },
};

const statusOrder: OrderStatus[] = ['received', 'preparing', 'out_for_delivery', 'delivered'];

export const OrderTrackingScreen = ({ route, navigation }: any) => {
  const { orderId } = route.params;
  const { colors } = useTheme();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    loadOrder();
  }, [orderId]);

  useEffect(() => {
    if (!order || order.status === 'delivered') return;

    const interval = setInterval(async () => {
      const currentStatusIndex = statusOrder.indexOf(order.status);
      if (currentStatusIndex < statusOrder.length - 1) {
        const nextStatus = statusOrder[currentStatusIndex + 1];
        await orderService.updateOrderStatus(orderId, nextStatus);
        await loadOrder();
      }
    }, 8000);

    return () => clearInterval(interval);
  }, [order, orderId]);

  const loadOrder = async () => {
    const loadedOrder = await orderService.getOrderById(orderId);
    if (loadedOrder) {
      setOrder(loadedOrder);
    }
  };

  if (!order) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
          Carregando pedido...
        </Text>
      </SafeAreaView>
    );
  }

  const currentStatusIndex = statusOrder.indexOf(order.status);
  const estimatedTime = order.estimatedDeliveryTime
    ? new Date(order.estimatedDeliveryTime).toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeIn} style={styles.header}>
          <MaterialIcons name="celebration" size={48} color={colors.primary} />
          <Text style={[styles.title, { color: colors.text }]}>Pedido confirmado!</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Pedido #{order.id.slice(-6)}
          </Text>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(200)}
          style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <View style={styles.cardHeader}>
            <MaterialIcons name="schedule" size={24} color={colors.primary} />
            <Text style={[styles.cardTitle, { color: colors.text }]}>
              {order.status === 'delivered' ? 'Entregue' : 'Previsão de entrega'}
            </Text>
          </View>
          <Text style={[styles.estimatedTime, { color: colors.text }]}>
            {estimatedTime || 'Aguarde...'}
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(400)} style={styles.timelineContainer}>
          {statusOrder.map((status, index) => {
            const isCompleted = index <= currentStatusIndex;
            const isCurrent = index === currentStatusIndex;
            const info = statusInfo[status];

            return (
              <View key={status} style={styles.timelineItem}>
                <View style={styles.timelineLeft}>
                  <View
                    style={[
                      styles.timelineIcon,
                      {
                        backgroundColor: isCompleted ? colors.primary : colors.surface,
                        borderColor: isCompleted ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    <MaterialIcons
                      name={info.icon as any}
                      size={24}
                      color={isCompleted ? '#FFFFFF' : colors.textSecondary}
                    />
                  </View>
                  {index < statusOrder.length - 1 && (
                    <View
                      style={[
                        styles.timelineLine,
                        {
                          backgroundColor: isCompleted ? colors.primary : colors.border,
                        },
                      ]}
                    />
                  )}
                </View>
                <View style={styles.timelineRight}>
                  <Text
                    style={[
                      styles.timelineLabel,
                      {
                        color: isCompleted ? colors.text : colors.textSecondary,
                        fontWeight: isCurrent ? '600' : '400',
                      },
                    ]}
                  >
                    {info.label}
                  </Text>
                  <Text style={[styles.timelineDescription, { color: colors.textSecondary }]}>
                    {info.description}
                  </Text>
                </View>
              </View>
            );
          })}
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(600)}
          style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <View style={styles.cardHeader}>
            <MaterialIcons name="chat" size={24} color={colors.secondary} />
            <Text style={[styles.cardTitle, { color: colors.text }]}>WhatsApp</Text>
          </View>
          <Text style={[styles.whatsappText, { color: colors.textSecondary }]}>
            Confirmação enviada pelo WhatsApp
          </Text>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(800)}
          style={[styles.orderSummary, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <Text style={[styles.summaryTitle, { color: colors.text }]}>Resumo do pedido</Text>
          
          <View style={styles.orderInfo}>
            <Text style={[styles.orderInfoLabel, { color: colors.textSecondary }]}>
              Método de entrega
            </Text>
            <Text style={[styles.orderInfoValue, { color: colors.text }]}>
              {order.deliveryMethod === 'delivery' ? 'Entrega' : 'Retirada'}
            </Text>
          </View>

          {order.address && (
            <View style={styles.orderInfo}>
              <Text style={[styles.orderInfoLabel, { color: colors.textSecondary }]}>Endereço</Text>
              <Text style={[styles.orderInfoValue, { color: colors.text }]}>{order.address}</Text>
            </View>
          )}

          <View style={styles.orderInfo}>
            <Text style={[styles.orderInfoLabel, { color: colors.textSecondary }]}>
              Forma de pagamento
            </Text>
            <Text style={[styles.orderInfoValue, { color: colors.text }]}>
              {order.paymentMethod === 'pix'
                ? 'Pix'
                : order.paymentMethod === 'card'
                ? 'Cartão na entrega'
                : 'Dinheiro'}
            </Text>
          </View>

          <View style={[styles.summaryDivider, { backgroundColor: colors.border }]} />

          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Subtotal</Text>
            <Text style={[styles.summaryValue, { color: colors.text }]}>
              R$ {order.subtotal.toFixed(2).replace('.', ',')}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Entrega</Text>
            <Text style={[styles.summaryValue, { color: colors.text }]}>
              {order.deliveryFee === 0 ? 'Grátis' : `R$ ${order.deliveryFee.toFixed(2).replace('.', ',')}`}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryTotal, { color: colors.text }]}>Total</Text>
            <Text style={[styles.summaryTotal, { color: colors.primary }]}>
              R$ {order.total.toFixed(2).replace('.', ',')}
            </Text>
          </View>
        </Animated.View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Button
          title={order.status === 'delivered' ? 'Ver histórico' : 'Voltar ao início'}
          onPress={() => {
            if (order.status === 'delivered') {
              navigation.navigate('OrderHistory');
            } else {
              navigation.navigate('Home');
            }
          }}
          variant="outline"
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
    paddingHorizontal: Spacing.md,
  },
  loadingText: {
    ...Typography.body,
    textAlign: 'center',
    marginTop: Spacing.xxl,
  },
  header: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  title: {
    ...Typography.h1,
    marginTop: Spacing.md,
  },
  subtitle: {
    ...Typography.body,
    marginTop: Spacing.xs,
  },
  card: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  cardTitle: {
    ...Typography.bodyBold,
    marginLeft: Spacing.sm,
  },
  estimatedTime: {
    ...Typography.h2,
    textAlign: 'center',
    marginVertical: Spacing.sm,
  },
  whatsappText: {
    ...Typography.body,
  },
  timelineContainer: {
    marginVertical: Spacing.md,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  timelineLeft: {
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  timelineIcon: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.round,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  timelineLine: {
    width: 3,
    flex: 1,
    marginVertical: Spacing.xs,
  },
  timelineRight: {
    flex: 1,
    paddingTop: Spacing.sm,
  },
  timelineLabel: {
    ...Typography.bodyBold,
  },
  timelineDescription: {
    ...Typography.caption,
    marginTop: Spacing.xs,
  },
  orderSummary: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
  },
  summaryTitle: {
    ...Typography.h3,
    marginBottom: Spacing.md,
  },
  orderInfo: {
    marginBottom: Spacing.md,
  },
  orderInfoLabel: {
    ...Typography.caption,
    marginBottom: Spacing.xs,
  },
  orderInfoValue: {
    ...Typography.body,
  },
  summaryDivider: {
    height: 1,
    marginVertical: Spacing.md,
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
  summaryTotal: {
    ...Typography.h3,
  },
  footer: {
    padding: Spacing.md,
    borderTopWidth: 1,
  },
});
