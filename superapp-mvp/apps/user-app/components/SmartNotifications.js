import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Badge
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SmartNotifications = ({ notifications, onMarkRead, onClear }) => {
  const [groupedNotifications, setGroupedNotifications] = useState([]);

  useEffect(() => {
    groupNotifications(notifications);
  }, [notifications]);

  const groupNotifications = (notifs) => {
    const groups = {};
    
    notifs.forEach(notif => {
      if (notif.orderId && notif.type.startsWith('order_')) {
        const key = notif.orderId;
        if (!groups[key]) {
          groups[key] = {
            id: key,
            orderId: notif.orderId,
            type: 'order_group',
            updates: [],
            latestTime: notif.timestamp,
            unread: 0
          };
        }
        groups[key].updates.push(notif);
        if (!notif.read) groups[key].unread++;
        if (new Date(notif.timestamp) > new Date(groups[key].latestTime)) {
          groups[key].latestTime = notif.timestamp;
        }
      } else {
        groups[notif.id] = notif;
      }
    });

    const grouped = Object.values(groups).sort((a, b) => 
      new Date(b.latestTime || b.timestamp) - new Date(a.latestTime || a.timestamp)
    );
    
    setGroupedNotifications(grouped);
  };

  const renderNotification = ({ item }) => {
    if (item.type === 'order_group') {
      return (
        <TouchableOpacity style={styles.groupCard}>
          <View style={styles.notificationHeader}>
            <Ionicons name="receipt" size={24} color="#007AFF" />
            <View style={styles.notificationContent}>
              <Text style={styles.groupTitle}>Order #{item.orderId}</Text>
              <Text style={styles.groupSummary}>
                {item.updates.length} updates • {item.updates[item.updates.length - 1].message}
              </Text>
              <Text style={styles.timestamp}>
                {new Date(item.latestTime).toLocaleTimeString()}
              </Text>
            </View>
            {item.unread > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.unread}</Text>
              </View>
            )}
          </View>
          
          <View style={styles.updatesList}>
            {item.updates.slice(-3).map((update, index) => (
              <View key={index} style={styles.updateItem}>
                <View style={styles.updateDot} />
                <Text style={styles.updateText}>{update.message}</Text>
              </View>
            ))}
          </View>
        </TouchableOpacity>
      );
    }

    return (
      <TouchableOpacity 
        style={[styles.notificationCard, !item.read && styles.unreadCard]}
        onPress={() => onMarkRead(item.id)}
      >
        <View style={styles.notificationHeader}>
          <Ionicons 
            name={getNotificationIcon(item.type)} 
            size={24} 
            color={getNotificationColor(item.type)} 
          />
          <View style={styles.notificationContent}>
            <Text style={styles.notificationTitle}>{item.title}</Text>
            <Text style={styles.notificationMessage}>{item.message}</Text>
            <Text style={styles.timestamp}>
              {new Date(item.timestamp).toLocaleTimeString()}
            </Text>
          </View>
          {!item.read && <View style={styles.unreadDot} />}
        </View>
      </TouchableOpacity>
    );
  };

  const getNotificationIcon = (type) => {
    const icons = {
      order_confirmed: 'checkmark-circle',
      order_preparing: 'restaurant',
      order_shipped: 'car',
      order_delivered: 'home',
      payment: 'card',
      promotion: 'gift',
      emergency: 'warning'
    };
    return icons[type] || 'notifications';
  };

  const getNotificationColor = (type) => {
    const colors = {
      order_confirmed: '#4CAF50',
      order_preparing: '#FF9800',
      order_shipped: '#2196F3',
      order_delivered: '#4CAF50',
      payment: '#9C27B0',
      promotion: '#E91E63',
      emergency: '#F44336'
    };
    return colors[type] || '#666';
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
        <TouchableOpacity onPress={onClear}>
          <Text style={styles.clearText}>Clear All</Text>
        </TouchableOpacity>
      </View>
      
      <FlatList
        data={groupedNotifications}
        renderItem={renderNotification}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />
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
    backgroundColor: 'white'
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333'
  },
  clearText: {
    color: '#007AFF',
    fontSize: 16
  },
  notificationCard: {
    backgroundColor: 'white',
    marginHorizontal: 15,
    marginVertical: 5,
    borderRadius: 12,
    padding: 15
  },
  groupCard: {
    backgroundColor: 'white',
    marginHorizontal: 15,
    marginVertical: 5,
    borderRadius: 12,
    padding: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF'
  },
  unreadCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF'
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start'
  },
  notificationContent: {
    flex: 1,
    marginLeft: 12
  },
  groupTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333'
  },
  groupSummary: {
    fontSize: 14,
    color: '#666',
    marginTop: 4
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333'
  },
  notificationMessage: {
    fontSize: 14,
    color: '#666',
    marginTop: 4
  },
  timestamp: {
    fontSize: 12,
    color: '#999',
    marginTop: 8
  },
  badge: {
    backgroundColor: '#F44336',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center'
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold'
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF'
  },
  updatesList: {
    marginTop: 12,
    paddingLeft: 36
  },
  updateItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4
  },
  updateDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#007AFF',
    marginRight: 8
  },
  updateText: {
    fontSize: 13,
    color: '#666'
  }
});

export default SmartNotifications;