import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export const BiometricSetup = ({ onComplete }) => {
  const [isEnabled, setIsEnabled] = useState(false);

  const enableBiometric = async () => {
    setIsEnabled(true);
    onComplete(true);
    Alert.alert('Success', 'Biometric authentication enabled');
  };

  return (
    <View style={styles.securityCard}>
      <Ionicons name="finger-print" size={40} color="#4CAF50" />
      <Text style={styles.securityTitle}>Biometric Security</Text>
      <Text style={styles.securityDesc}>Secure your account with fingerprint or face recognition</Text>
      
      <TouchableOpacity 
        style={[styles.securityButton, isEnabled && styles.enabledButton]}
        onPress={enableBiometric}
        disabled={isEnabled}
      >
        <Text style={styles.securityButtonText}>
          {isEnabled ? 'Enabled' : 'Enable Biometric'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export const TrustedDevices = ({ devices, onRemoveDevice }) => {
  return (
    <View style={styles.securitySection}>
      <Text style={styles.sectionTitle}>Trusted Devices</Text>
      {devices.map(device => (
        <View key={device.id} style={styles.deviceCard}>
          <View style={styles.deviceInfo}>
            <Ionicons name="phone-portrait" size={24} color="#666" />
            <View style={styles.deviceDetails}>
              <Text style={styles.deviceName}>{device.name}</Text>
              <Text style={styles.deviceLastSeen}>Last seen: {device.lastActivity}</Text>
            </View>
          </View>
          <TouchableOpacity 
            style={styles.removeButton}
            onPress={() => onRemoveDevice(device.id)}
          >
            <Ionicons name="trash" size={20} color="#ff4444" />
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
};

export const SecurityAlerts = ({ alerts }) => {
  return (
    <View style={styles.securitySection}>
      <Text style={styles.sectionTitle}>Security Alerts</Text>
      {alerts.map(alert => (
        <View key={alert.id} style={[styles.alertCard, 
          alert.severity === 'critical' && styles.criticalAlert,
          alert.severity === 'high' && styles.highAlert
        ]}>
          <Ionicons 
            name={alert.severity === 'critical' ? 'warning' : 'information-circle'} 
            size={24} 
            color={alert.severity === 'critical' ? '#ff4444' : '#ff9800'} 
          />
          <View style={styles.alertContent}>
            <Text style={styles.alertTitle}>{alert.type.replace('_', ' ').toUpperCase()}</Text>
            <Text style={styles.alertMessage}>{alert.details}</Text>
            <Text style={styles.alertTime}>{alert.timestamp}</Text>
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  securityCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    margin: 15,
  },
  securityTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 15,
    color: '#333',
  },
  securityDesc: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 10,
  },
  securityButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 20,
  },
  enabledButton: {
    backgroundColor: '#4CAF50',
  },
  securityButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  securitySection: {
    backgroundColor: 'white',
    margin: 15,
    padding: 20,
    borderRadius: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  deviceCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  deviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  deviceDetails: {
    marginLeft: 15,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  deviceLastSeen: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  removeButton: {
    padding: 10,
  },
  alertCard: {
    flexDirection: 'row',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: '#f8f9fa',
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  criticalAlert: {
    borderLeftColor: '#ff4444',
    backgroundColor: '#fff5f5',
  },
  highAlert: {
    borderLeftColor: '#ff9800',
    backgroundColor: '#fffbf0',
  },
  alertContent: {
    marginLeft: 15,
    flex: 1,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  alertMessage: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  alertTime: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
  },
});