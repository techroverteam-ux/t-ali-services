import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  FlatList,
  Switch
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const BusinessApp = () => {
  const [business, setBusiness] = useState(null);
  const [orders, setOrders] = useState([]);
  const [isOnline, setIsOnline] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    loadBusinessData();
    loadOrders();
  }, []);

  const loadBusinessData = () => {
    setBusiness({
      id: '1',
      name: 'Rajasthani Sweets & Snacks',
      category: 'Food & Dining',
      rating: 4.5,
      reviewCount: 127,
      status: 'open'
    });
  };

  const loadOrders = () => {
    setOrders([
      {
        id: '1',
        customerName: 'Priya Sharma',
        items: [{ name: 'Ghevar', quantity: 2, price: 150 }],
        total: 300,
        status: 'pending',
        orderTime: '10:30 AM'
      },
      {
        id: '2',
        customerName: 'Rajesh Kumar',
        items: [{ name: 'Kachori', quantity: 4, price: 25 }],
        total: 100,
        status: 'confirmed',
        orderTime: '11:15 AM'
      }
    ]);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    Alert.alert('Success', `Order ${newStatus} successfully`);
  };

  const DashboardTab = () => (
    <ScrollView style={styles.tabContent}>
      <View style={styles.businessHeader}>
        <Text style={styles.businessName}>{business?.name}</Text>
        <View style={styles.statusContainer}>
          <Text style={styles.statusLabel}>Status:</Text>
          <Switch
            value={isOnline}
            onValueChange={setIsOnline}
            trackColor={{ false: '#767577', true: '#4CAF50' }}
          />
          <Text style={[styles.statusText, { color: isOnline ? '#4CAF50' : '#F44336' }]}>
            {isOnline ? 'Online' : 'Offline'}
          </Text>
        </View>
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Ionicons name="receipt" size={32} color="#007AFF" />
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Today's Orders</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="cash" size={32} color="#4CAF50" />
          <Text style={styles.statNumber}>₹2,450</Text>
          <Text style={styles.statLabel}>Today's Revenue</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="star" size={32} color="#FFD700" />
          <Text style={styles.statNumber}>{business?.rating}</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="people" size={32} color="#FF6B6B" />
          <Text style={styles.statNumber}>{business?.reviewCount}</Text>
          <Text style={styles.statLabel}>Reviews</Text>
        </View>
      </View>
    </ScrollView>
  );

  const OrdersTab = () => (
    <ScrollView style={styles.tabContent}>
      <View style={styles.ordersHeader}>
        <Text style={styles.sectionTitle}>Incoming Orders</Text>
        <Text style={styles.orderCount}>{orders.length} orders</Text>
      </View>

      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <Text style={styles.customerName}>{item.customerName}</Text>
              <Text style={styles.orderTime}>{item.orderTime}</Text>
            </View>
            
            <View style={styles.orderItems}>
              {item.items.map((orderItem, index) => (
                <Text key={index} style={styles.orderItem}>
                  {orderItem.quantity}x {orderItem.name} - ₹{orderItem.price * orderItem.quantity}
                </Text>
              ))}
            </View>
            
            <View style={styles.orderFooter}>
              <Text style={styles.orderTotal}>Total: ₹{item.total}</Text>
              <View style={styles.orderActions}>
                {item.status === 'pending' && (
                  <>
                    <TouchableOpacity
                      style={[styles.orderButton, styles.acceptButton]}
                      onPress={() => updateOrderStatus(item.id, 'confirmed')}
                    >
                      <Text style={styles.orderButtonText}>Accept</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.orderButton, styles.rejectButton]}
                      onPress={() => updateOrderStatus(item.id, 'cancelled')}
                    >
                      <Text style={styles.orderButtonText}>Reject</Text>
                    </TouchableOpacity>
                  </>
                )}
                {item.status === 'confirmed' && (
                  <TouchableOpacity
                    style={[styles.orderButton, styles.readyButton]}
                    onPress={() => updateOrderStatus(item.id, 'ready')}
                  >
                    <Text style={styles.orderButtonText}>Mark Ready</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
        )}
        scrollEnabled={false}
      />
    </ScrollView>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardTab />;
      case 'orders':
        return <OrdersTab />;
      default:
        return <DashboardTab />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Business Dashboard</Text>
        <TouchableOpacity>
          <Ionicons name="notifications" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      {renderTabContent()}

      <View style={styles.bottomTabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'dashboard' && styles.activeTab]}
          onPress={() => setActiveTab('dashboard')}
        >
          <Ionicons 
            name="home" 
            size={24} 
            color={activeTab === 'dashboard' ? '#007AFF' : '#666'} 
          />
          <Text style={[styles.tabText, activeTab === 'dashboard' && styles.activeTabText]}>
            Dashboard
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tab, activeTab === 'orders' && styles.activeTab]}
          onPress={() => setActiveTab('orders')}
        >
          <Ionicons 
            name="receipt" 
            size={24} 
            color={activeTab === 'orders' ? '#007AFF' : '#666'} 
          />
          <Text style={[styles.tabText, activeTab === 'orders' && styles.activeTabText]}>
            Orders
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
    backgroundColor: 'white'
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333'
  },
  tabContent: {
    flex: 1,
    padding: 20
  },
  businessHeader: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20
  },
  businessName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  statusLabel: {
    fontSize: 16,
    color: '#666',
    marginRight: 10
  },
  statusText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },
  statCard: {
    backgroundColor: 'white',
    width: '48%',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 15
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 10
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15
  },
  ordersHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20
  },
  orderCount: {
    fontSize: 16,
    color: '#666'
  },
  orderCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10
  },
  customerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333'
  },
  orderTime: {
    fontSize: 14,
    color: '#666'
  },
  orderItems: {
    marginBottom: 15
  },
  orderItem: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  orderTotal: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333'
  },
  orderActions: {
    flexDirection: 'row'
  },
  orderButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginLeft: 10
  },
  acceptButton: {
    backgroundColor: '#4CAF50'
  },
  rejectButton: {
    backgroundColor: '#F44336'
  },
  readyButton: {
    backgroundColor: '#FF9800'
  },
  orderButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14
  },
  bottomTabs: {
    flexDirection: 'row',
    backgroundColor: 'white'
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 15
  },
  activeTab: {
    borderTopWidth: 2,
    borderTopColor: '#007AFF'
  },
  tabText: {
    fontSize: 12,
    color: '#666',
    marginTop: 5
  },
  activeTabText: {
    color: '#007AFF',
    fontWeight: 'bold'
  }
});

export default BusinessApp;