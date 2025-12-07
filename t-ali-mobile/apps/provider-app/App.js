import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView, Switch, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

// Real-time Location Tracker
const LocationTracker = ({ isActive, onToggle }) => {
  return (
    <View style={styles.trackerCard}>
      <View style={styles.trackerHeader}>
        <Ionicons name="location" size={24} color={isActive ? '#4CAF50' : '#666'} />
        <Text style={styles.trackerTitle}>Live Tracking</Text>
        <Switch value={isActive} onValueChange={onToggle} />
      </View>
      <Text style={styles.trackerStatus}>
        {isActive ? 'Location sharing active' : 'Location sharing disabled'}
      </Text>
    </View>
  );
};

// Dashboard Screen
const DashboardScreen = () => {
  const [isOnline, setIsOnline] = useState(false);
  const [trackingActive, setTrackingActive] = useState(false);
  const [pendingDeliveries, setPendingDeliveries] = useState([
    { id: 1, customer: 'Priya Sharma', business: 'Rajasthani Sweets', pickup: 'Sardarpura', delivery: 'Ratanada', amount: 300 },
    { id: 2, customer: 'Rajesh Kumar', business: 'Kachori Corner', pickup: 'Clock Tower', delivery: 'Paota', amount: 150 }
  ]);

  const handleStatusToggle = () => {
    setIsOnline(!isOnline);
    Alert.alert(
      'Status Updated',
      `You are now ${!isOnline ? 'online' : 'offline'}`,
      [{ text: 'OK' }]
    );
  };

  const handleAcceptDelivery = (deliveryId) => {
    Alert.alert(
      'Delivery Accepted',
      'Customer and business have been notified',
      [{ text: 'OK' }]
    );
    setTrackingActive(true);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.statusCard}>
        <View style={styles.statusHeader}>
          <Text style={styles.statusTitle}>Provider Status</Text>
          <TouchableOpacity 
            style={[styles.statusButton, { backgroundColor: isOnline ? '#4CAF50' : '#ff4444' }]}
            onPress={handleStatusToggle}
          >
            <Text style={styles.statusButtonText}>
              {isOnline ? 'ONLINE' : 'OFFLINE'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <LocationTracker 
        isActive={trackingActive}
        onToggle={setTrackingActive}
      />

      <View style={styles.deliveriesSection}>
        <Text style={styles.sectionTitle}>Available Deliveries</Text>
        {pendingDeliveries.map(delivery => (
          <View key={delivery.id} style={styles.deliveryCard}>
            <View style={styles.deliveryInfo}>
              <Text style={styles.customerName}>{delivery.customer}</Text>
              <Text style={styles.businessName}>{delivery.business}</Text>
              <Text style={styles.route}>📍 {delivery.pickup} → {delivery.delivery}</Text>
              <Text style={styles.amount}>💰 ₹{delivery.amount} (Earn ₹{Math.round(delivery.amount * 0.1)})</Text>
            </View>
            <View style={styles.deliveryActions}>
              <TouchableOpacity 
                style={styles.acceptButton}
                onPress={() => handleAcceptDelivery(delivery.id)}
              >
                <Text style={styles.acceptButtonText}>Accept</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.declineButton}>
                <Text style={styles.declineButtonText}>Skip</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

// Earnings Screen
const EarningsScreen = () => {
  const earnings = {
    today: 250,
    week: 1200,
    month: 4800
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.earningsGrid}>
        <View style={styles.earningCard}>
          <Text style={styles.earningAmount}>${earnings.today}</Text>
          <Text style={styles.earningLabel}>Today</Text>
        </View>
        <View style={styles.earningCard}>
          <Text style={styles.earningAmount}>${earnings.week}</Text>
          <Text style={styles.earningLabel}>This Week</Text>
        </View>
        <View style={styles.earningCard}>
          <Text style={styles.earningAmount}>${earnings.month}</Text>
          <Text style={styles.earningLabel}>This Month</Text>
        </View>
      </View>
    </ScrollView>
  );
};

// Profile Screen
const ProfileScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileHeader}>
        <Ionicons name="bicycle" size={100} color="#007AFF" />
        <Text style={styles.profileName}>Rajesh Kumar</Text>
        <Text style={styles.profileSpecialty}>Delivery Partner</Text>
      </View>

      <View style={styles.profileStats}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>4.8</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>89</Text>
          <Text style={styles.statLabel}>Deliveries</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>₹2,340</Text>
          <Text style={styles.statLabel}>Earned</Text>
        </View>
      </View>
    </ScrollView>
  );
};

// Main App
export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'Dashboard') iconName = 'speedometer';
            else if (route.name === 'Earnings') iconName = 'wallet';
            else if (route.name === 'Profile') iconName = 'person';
            
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#2196F3',
          tabBarInactiveTintColor: 'gray',
          tabBarLabelStyle: { fontSize: 16 },
          tabBarStyle: { height: 70, paddingBottom: 10 }
        })}
      >
        <Tab.Screen name="Dashboard" component={DashboardScreen} />
        <Tab.Screen name="Earnings" component={EarningsScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  statusCard: {
    backgroundColor: 'white',
    margin: 15,
    padding: 20,
    borderRadius: 15,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  statusButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
  },
  statusButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  trackerCard: {
    backgroundColor: 'white',
    margin: 15,
    padding: 20,
    borderRadius: 15,
  },
  trackerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  trackerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginLeft: 10,
  },
  trackerStatus: {
    fontSize: 14,
    color: '#666',
    marginTop: 10,
  },
  deliveriesSection: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  deliveryCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
  },
  deliveryInfo: {
    marginBottom: 15,
  },
  customerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  businessName: {
    fontSize: 16,
    color: '#007AFF',
    marginTop: 5,
  },
  route: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  amount: {
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: 'bold',
    marginTop: 5,
  },
  deliveryActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  acceptButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
    flex: 0.45,
  },
  acceptButtonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
  declineButton: {
    backgroundColor: '#ff4444',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
    flex: 0.45,
  },
  declineButtonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
  earningsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 15,
    justifyContent: 'space-between',
  },
  earningCard: {
    backgroundColor: 'white',
    width: '48%',
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 15,
  },
  earningAmount: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  earningLabel: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  profileHeader: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: 'white',
    margin: 15,
    borderRadius: 15,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 15,
    color: '#333',
  },
  profileSpecialty: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  profileStats: {
    flexDirection: 'row',
    backgroundColor: 'white',
    margin: 15,
    borderRadius: 15,
    padding: 20,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
});