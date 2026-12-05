import AsyncStorage from '@react-native-async-storage/async-storage';
import { Order } from '../types';

const ORDERS_KEY = '@sabor_da_casa:orders';

export const orderService = {
  async saveOrder(order: Order): Promise<void> {
    try {
      const orders = await this.getOrders();
      orders.unshift(order);
      await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch (error) {
      console.error('Error saving order:', error);
    }
  },

  async getOrders(): Promise<Order[]> {
    try {
      const ordersJson = await AsyncStorage.getItem(ORDERS_KEY);
      if (ordersJson) {
        const orders = JSON.parse(ordersJson);
        return orders.map((order: any) => ({
          ...order,
          createdAt: new Date(order.createdAt),
          estimatedDeliveryTime: order.estimatedDeliveryTime
            ? new Date(order.estimatedDeliveryTime)
            : undefined,
        }));
      }
      return [];
    } catch (error) {
      console.error('Error loading orders:', error);
      return [];
    }
  },

  async getOrderById(orderId: string): Promise<Order | null> {
    const orders = await this.getOrders();
    return orders.find((order) => order.id === orderId) || null;
  },

  async updateOrderStatus(orderId: string, status: Order['status']): Promise<void> {
    try {
      const orders = await this.getOrders();
      const orderIndex = orders.findIndex((o) => o.id === orderId);
      if (orderIndex !== -1) {
        orders[orderIndex].status = status;
        await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
      }
    } catch (error) {
      console.error('Error updating order status:', error);
    }
  },
};
