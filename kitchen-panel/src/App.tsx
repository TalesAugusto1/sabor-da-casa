import React, { useState, useEffect } from 'react';
import './App.css';

interface Order {
  id: string;
  items: Array<{
    dish: { name: string };
    quantity: number;
  }>;
  total: number;
  deliveryMethod: 'delivery' | 'pickup';
  status: 'received' | 'preparing' | 'out_for_delivery' | 'delivered';
  createdAt: string;
}

const statusLabels: Record<Order['status'], string> = {
  received: 'Recebido',
  preparing: 'Em preparo',
  out_for_delivery: 'Saiu para entrega',
  delivered: 'Entregue',
};

const statusOrder: Order['status'][] = ['received', 'preparing', 'out_for_delivery', 'delivered'];

function App() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  useEffect(() => {
    loadOrders();
    const interval = setInterval(() => {
      loadOrders();
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const loadOrders = async () => {
    try {
      const ordersJson = localStorage.getItem('@sabor_da_casa:orders');
      if (ordersJson) {
        const loadedOrders: Order[] = JSON.parse(ordersJson);
        const activeOrders = loadedOrders.filter((o) => o.status !== 'delivered');
        setOrders(activeOrders);
        setLastUpdate(new Date());
      }
    } catch (error) {
      console.error('Error loading orders:', error);
    }
  };

  const updateOrderStatus = async (orderId: string, newStatus: Order['status']) => {
    try {
      const ordersJson = localStorage.getItem('@sabor_da_casa:orders');
      if (ordersJson) {
        const allOrders: Order[] = JSON.parse(ordersJson);
        const orderIndex = allOrders.findIndex((o) => o.id === orderId);
        if (orderIndex !== -1) {
          allOrders[orderIndex].status = newStatus;
          localStorage.setItem('@sabor_da_casa:orders', JSON.stringify(allOrders));
          loadOrders();
        }
      }
    } catch (error) {
      console.error('Error updating order:', error);
    }
  };

  const getNextStatus = (currentStatus: Order['status']): Order['status'] | null => {
    const currentIndex = statusOrder.indexOf(currentStatus);
    if (currentIndex < statusOrder.length - 1) {
      return statusOrder[currentIndex + 1];
    }
    return null;
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>🍽️ Sabor da Casa</h1>
          <p className="subtitle">Painel da Cozinha</p>
        </div>
        <div className="last-update">
          Última atualização: {lastUpdate.toLocaleTimeString('pt-BR')}
        </div>
      </header>

      <main className="main">
        {orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h2>Nenhum pedido ativo</h2>
            <p>Os novos pedidos aparecerão aqui automaticamente</p>
          </div>
        ) : (
          <div className="orders-grid">
            {orders.map((order) => (
              <div key={order.id} className={`order-card status-${order.status}`}>
                <div className="order-header">
                  <div>
                    <h3>Pedido #{order.id.slice(-6)}</h3>
                    <p className="order-time">{formatTime(order.createdAt)}</p>
                  </div>
                  <span className={`status-badge ${order.status}`}>
                    {statusLabels[order.status]}
                  </span>
                </div>

                <div className="order-items">
                  {order.items.map((item, index) => (
                    <div key={index} className="order-item">
                      <span className="item-quantity">{item.quantity}x</span>
                      <span className="item-name">{item.dish.name}</span>
                    </div>
                  ))}
                </div>

                <div className="order-info">
                  <div className="info-row">
                    <span>Entrega:</span>
                    <span>{order.deliveryMethod === 'delivery' ? 'Delivery' : 'Retirada'}</span>
                  </div>
                  <div className="info-row">
                    <span>Total:</span>
                    <span className="total">R$ {order.total.toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>

                {getNextStatus(order.status) && (
                  <button
                    className="action-button"
                    onClick={() => updateOrderStatus(order.id, getNextStatus(order.status)!)}
                  >
                    Avançar para: {statusLabels[getNextStatus(order.status)!]}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="footer">
        <p>DEMO - Sistema de pedidos simulado</p>
      </footer>
    </div>
  );
}

export default App;
