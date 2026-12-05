import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme, Spacing, BorderRadius, Typography } from '../utils/theme';
import { Order } from '../types';
import { orderService } from '../services/orderService';

const statusLabels: Record<Order['status'], string> = {
  received: 'Recebido',
  preparing: 'Em preparo',
  out_for_delivery: 'Saiu para entrega',
  delivered: 'Entregue',
};

export const OrderHistoryScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  const [orders, setOrders] = useState<Order[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadOrders();
    }, [])
  );

  const loadOrders = async () => {
    const loadedOrders = await orderService.getOrders();
    setOrders(loadedOrders);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (orders.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Histórico</Text>
        </View>
        <View style={styles.emptyContainer}>
          <MaterialIcons name="history" size={80} color={colors.border} />
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            Nenhum pedido ainda
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Histórico</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {orders.map((order) => (
          <TouchableOpacity
            key={order.id}
            style={[styles.orderCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => navigation.navigate('OrderTracking', { orderId: order.id })}
            activeOpacity={0.7}
          >
            <View style={styles.orderHeader}>
              <View style={styles.orderHeaderLeft}>
                <Text style={[styles.orderId, { color: colors.text }]}>
                  Pedido #{order.id.slice(-6)}
                </Text>
                <Text style={[styles.orderDate, { color: colors.textSecondary }]}>
                  {formatDate(order.createdAt)}
                </Text>
              </View>
              <View
                style={[
                  styles.statusBadge,
                  {
                    backgroundColor:
                      order.status === 'delivered' ? colors.success + '20' : colors.secondary + '20',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    {
                      color: order.status === 'delivered' ? colors.success : colors.secondary,
                    },
                  ]}
                >
                  {statusLabels[order.status]}
                </Text>
              </View>
            </View>

            <View style={styles.orderItems}>
              <Text style={[styles.itemsLabel, { color: colors.textSecondary }]}>
                {order.items.length} {order.items.length === 1 ? 'item' : 'itens'}
              </Text>
              {order.items.slice(0, 2).map((item, index) => (
                <Text
                  key={index}
                  style={[styles.itemName, { color: colors.text }]}
                  numberOfLines={1}
                >
                  · {item.quantity}x {item.dish.name}
                </Text>
              ))}
              {order.items.length > 2 && (
                <Text style={[styles.moreItems, { color: colors.textSecondary }]}>
                  + {order.items.length - 2} {order.items.length - 2 === 1 ? 'item' : 'itens'}
                </Text>
              )}
            </View>

            <View style={styles.orderFooter}>
              <Text style={[styles.orderTotal, { color: colors.primary }]}>
                R$ {order.total.toFixed(2).replace('.', ',')}
              </Text>
              <MaterialIcons name="chevron-right" size={24} color={colors.textSecondary} />
            </View>
          </TouchableOpacity>
        ))}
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    ...Typography.h3,
    marginTop: Spacing.lg,
  },
  orderCard: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  orderHeaderLeft: {
    flex: 1,
  },
  orderId: {
    ...Typography.bodyBold,
  },
  orderDate: {
    ...Typography.caption,
    marginTop: Spacing.xs,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  statusText: {
    ...Typography.captionBold,
    fontSize: 12,
  },
  orderItems: {
    marginBottom: Spacing.md,
  },
  itemsLabel: {
    ...Typography.captionBold,
    marginBottom: Spacing.xs,
  },
  itemName: {
    ...Typography.caption,
    marginTop: Spacing.xs,
  },
  moreItems: {
    ...Typography.caption,
    marginTop: Spacing.xs,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderTotal: {
    ...Typography.h3,
  },
});
