import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  TextInput
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SecurityScreen({ navigation, user }) {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [locationSharing, setLocationSharing] = useState(true);
  const [emergencyContact, setEmergencyContact] = useState('');

  const handleTwoFactorToggle = () => {
    if (!twoFactorEnabled) {
      Alert.alert(
        'Enable 2FA',
        'This will add extra security to your payments',
        [
          { text: 'Cancel' },
          { text: 'Enable', onPress: () => setTwoFactorEnabled(true) }
        ]
      );
    } else {
      setTwoFactorEnabled(false);
    }
  };

  const addEmergencyContact = () => {
    if (emergencyContact.length === 10) {
      Alert.alert('Success', 'Emergency contact added');
      setEmergencyContact('');
    } else {
      Alert.alert('Error', 'Please enter valid 10-digit number');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Security & Privacy</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account Security</Text>
        
        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Ionicons name="shield-checkmark" size={24} color="#4CAF50" />
            <View style={styles.settingText}>
              <Text style={styles.settingLabel}>Two-Factor Authentication</Text>
              <Text style={styles.settingDesc}>Extra security for payments</Text>
            </View>
          </View>
          <Switch
            value={twoFactorEnabled}
            onValueChange={handleTwoFactorToggle}
            trackColor={{ false: '#767577', true: '#4CAF50' }}
          />
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Ionicons name="location" size={24} color="#007AFF" />
            <View style={styles.settingText}>
              <Text style={styles.settingLabel}>Location Sharing</Text>
              <Text style={styles.settingDesc}>For delivery tracking</Text>
            </View>
          </View>
          <Switch
            value={locationSharing}
            onValueChange={setLocationSharing}
            trackColor={{ false: '#767577', true: '#007AFF' }}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Emergency Contacts</Text>
        
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Add emergency contact number"
            value={emergencyContact}
            onChangeText={setEmergencyContact}
            keyboardType="numeric"
            maxLength={10}
          />
          <TouchableOpacity style={styles.addButton} onPress={addEmergencyContact}>
            <Ionicons name="add" size={24} color="white" />
          </TouchableOpacity>
        </View>

        <View style={styles.contactItem}>
          <Ionicons name="person" size={20} color="#666" />
          <Text style={styles.contactText}>+91 98765 43210 (Mother)</Text>
          <TouchableOpacity>
            <Ionicons name="trash" size={20} color="#F44336" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Privacy Settings</Text>
        
        <TouchableOpacity style={styles.privacyItem}>
          <Ionicons name="eye-off" size={24} color="#666" />
          <View style={styles.privacyText}>
            <Text style={styles.privacyLabel}>Phone Number Privacy</Text>
            <Text style={styles.privacyDesc}>Your number is masked to businesses</Text>
          </View>
          <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.privacyItem}>
          <Ionicons name="lock-closed" size={24} color="#666" />
          <View style={styles.privacyText}>
            <Text style={styles.privacyLabel}>Data Encryption</Text>
            <Text style={styles.privacyDesc}>All data is encrypted end-to-end</Text>
          </View>
          <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Payment Security</Text>
        
        <View style={styles.securityBadge}>
          <Ionicons name="card" size={32} color="#4CAF50" />
          <Text style={styles.badgeTitle}>PCI-DSS Compliant</Text>
          <Text style={styles.badgeDesc}>Your payment data is secure</Text>
        </View>

        <View style={styles.securityBadge}>
          <Ionicons name="shield" size={32} color="#007AFF" />
          <Text style={styles.badgeTitle}>Fraud Protection</Text>
          <Text style={styles.badgeDesc}>AI-powered fraud detection</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.emergencyButton}>
        <Ionicons name="warning" size={24} color="white" />
        <Text style={styles.emergencyText}>Emergency Alert</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa'
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
    backgroundColor: 'white'
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 15,
    color: '#333'
  },
  section: {
    backgroundColor: 'white',
    marginTop: 10,
    padding: 20
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  },
  settingText: {
    marginLeft: 15,
    flex: 1
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333'
  },
  settingDesc: {
    fontSize: 14,
    color: '#666',
    marginTop: 2
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    padding: 15,
    fontSize: 16
  },
  addButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    marginLeft: 10
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  },
  contactText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#333'
  },
  privacyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  },
  privacyText: {
    flex: 1,
    marginLeft: 15
  },
  privacyLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333'
  },
  privacyDesc: {
    fontSize: 14,
    color: '#666',
    marginTop: 2
  },
  securityBadge: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
    borderRadius: 15,
    marginBottom: 15
  },
  badgeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 10
  },
  badgeDesc: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
    textAlign: 'center'
  },
  emergencyButton: {
    backgroundColor: '#F44336',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    margin: 20,
    borderRadius: 15
  },
  emergencyText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10
  }
});