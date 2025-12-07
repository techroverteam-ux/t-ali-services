import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ProviderWelcome = ({ onContinue }) => {
  return (
    <View style={styles.welcomeContainer}>
      <View style={styles.logoSection}>
        <Ionicons name="briefcase" size={80} color="#2196F3" />
        <Text style={styles.appTitle}>Provider Portal</Text>
        <Text style={styles.appSubtitle}>Join our trusted service network</Text>
      </View>

      <View style={styles.benefitsList}>
        <View style={styles.benefitItem}>
          <Ionicons name="cash" size={40} color="#4CAF50" />
          <Text style={styles.benefitTitle}>Earn More</Text>
          <Text style={styles.benefitDesc}>Flexible schedule, competitive rates</Text>
        </View>
        
        <View style={styles.benefitItem}>
          <Ionicons name="shield" size={40} color="#ff9800" />
          <Text style={styles.benefitTitle}>Stay Safe</Text>
          <Text style={styles.benefitDesc}>Real-time tracking and emergency support</Text>
        </View>
        
        <View style={styles.benefitItem}>
          <Ionicons name="people" size={40} color="#9c27b0" />
          <Text style={styles.benefitTitle}>Help Others</Text>
          <Text style={styles.benefitDesc}>Provide essential services to elderly</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.continueButton} onPress={onContinue}>
        <Text style={styles.continueButtonText}>Join as Provider</Text>
      </TouchableOpacity>
    </View>
  );
};

const ProviderLogin = ({ onLogin, onSignup }) => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });

  return (
    <View style={styles.authContainer}>
      <View style={styles.authHeader}>
        <Text style={styles.authTitle}>Provider Login</Text>
        <Text style={styles.authSubtitle}>Access your provider dashboard</Text>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>Email</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="mail" size={24} color="#666" />
          <TextInput
            style={styles.textInput}
            placeholder="provider@email.com"
            value={credentials.email}
            onChangeText={(text) => setCredentials({...credentials, email: text})}
            keyboardType="email-address"
          />
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>Password</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed" size={24} color="#666" />
          <TextInput
            style={styles.textInput}
            placeholder="Enter password"
            value={credentials.password}
            onChangeText={(text) => setCredentials({...credentials, password: text})}
            secureTextEntry
          />
        </View>
      </View>

      <TouchableOpacity style={styles.loginButton} onPress={() => onLogin(credentials)}>
        <Text style={styles.loginButtonText}>Sign In</Text>
      </TouchableOpacity>

      <View style={styles.signupSection}>
        <Text style={styles.signupText}>New provider?</Text>
        <TouchableOpacity onPress={onSignup}>
          <Text style={styles.signupLink}>Apply Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default function ProviderAuth({ onAuthComplete }) {
  const [currentScreen, setCurrentScreen] = useState('welcome');

  const handleLogin = (credentials) => {
    Alert.alert('Success', 'Provider login successful!', [
      { text: 'OK', onPress: onAuthComplete }
    ]);
  };

  if (currentScreen === 'welcome') {
    return <ProviderWelcome onContinue={() => setCurrentScreen('login')} />;
  }

  return (
    <ProviderLogin 
      onLogin={handleLogin}
      onSignup={() => Alert.alert('Info', 'Application process coming soon')}
    />
  );
}

const styles = StyleSheet.create({
  welcomeContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 20,
    justifyContent: 'space-between',
  },
  logoSection: {
    alignItems: 'center',
    marginTop: 60,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
  },
  appSubtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 10,
  },
  benefitsList: {
    flex: 1,
    justifyContent: 'center',
  },
  benefitItem: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
  },
  benefitTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 15,
  },
  benefitDesc: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 10,
  },
  continueButton: {
    backgroundColor: '#2196F3',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  continueButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  authContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 20,
  },
  authHeader: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 40,
  },
  authTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  authSubtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 10,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    marginLeft: 10,
    color: '#333',
  },
  loginButton: {
    backgroundColor: '#2196F3',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 20,
  },
  loginButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  signupSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },
  signupText: {
    fontSize: 16,
    color: '#666',
  },
  signupLink: {
    fontSize: 16,
    color: '#2196F3',
    fontWeight: 'bold',
    marginLeft: 5,
  },
});