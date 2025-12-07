import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ onContinue }) => {
  return (
    <View style={styles.welcomeContainer}>
      <View style={styles.logoSection}>
        <Ionicons name="medical" size={80} color="#4CAF50" />
        <Text style={styles.appTitle}>SuperApp</Text>
        <Text style={styles.appSubtitle}>Your trusted service companion</Text>
      </View>

      <View style={styles.welcomeContent}>
        <Text style={styles.welcomeTitle}>Welcome!</Text>
        <Text style={styles.welcomeText}>
          Get doctor visits, home care, and laundry services at your doorstep
        </Text>
        
        <View style={styles.featureList}>
          <View style={styles.featureItem}>
            <Ionicons name="shield-checkmark" size={30} color="#4CAF50" />
            <Text style={styles.featureText}>Safe & Secure</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="location" size={30} color="#2196F3" />
            <Text style={styles.featureText}>Real-time Tracking</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="call" size={30} color="#ff4444" />
            <Text style={styles.featureText}>Emergency Support</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.continueButton} onPress={onContinue}>
        <Text style={styles.continueButtonText}>Get Started</Text>
        <Ionicons name="arrow-forward" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
};

const LoginScreen = ({ onLogin, onSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    onLogin({ email, password });
  };

  return (
    <View style={styles.authContainer}>
      <View style={styles.authHeader}>
        <Text style={styles.authTitle}>Welcome Back</Text>
        <Text style={styles.authSubtitle}>Sign in to your account</Text>
      </View>

      <View style={styles.formContainer}>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Email Address</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="mail" size={24} color="#666" />
            <TextInput
              style={styles.textInput}
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Password</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed" size={24} color="#666" />
            <TextInput
              style={styles.textInput}
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons name={showPassword ? "eye-off" : "eye"} size={24} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Sign In</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.forgotPassword}>
          <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.signupSection}>
        <Text style={styles.signupText}>Don't have an account?</Text>
        <TouchableOpacity onPress={onSignup}>
          <Text style={styles.signupLink}>Create Account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default function AuthScreen({ onAuthComplete }) {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [isFirstTime, setIsFirstTime] = useState(true);

  useEffect(() => {
    checkFirstTime();
  }, []);

  const checkFirstTime = async () => {
    const hasOpened = await AsyncStorage.getItem('hasOpenedBefore');
    setIsFirstTime(!hasOpened);
  };

  const handleLogin = async (credentials) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      await AsyncStorage.setItem('hasOpenedBefore', 'true');
      await AsyncStorage.setItem('userToken', 'mock_token');
      
      Alert.alert('Success', 'Login successful!', [
        { text: 'OK', onPress: () => onAuthComplete() }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Login failed. Please try again.');
    }
  };

  const handleContinue = async () => {
    await AsyncStorage.setItem('hasOpenedBefore', 'true');
    setCurrentScreen('login');
  };

  if (isFirstTime && currentScreen === 'welcome') {
    return <WelcomeScreen onContinue={handleContinue} />;
  }

  return (
    <LoginScreen 
      onLogin={handleLogin}
      onSignup={() => setCurrentScreen('signup')}
    />
  );
}

const styles = StyleSheet.create({
  welcomeContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    justifyContent: 'space-between',
    padding: 20,
  },
  logoSection: {
    alignItems: 'center',
    marginTop: 60,
  },
  appTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
  },
  appSubtitle: {
    fontSize: 18,
    color: '#666',
    marginTop: 10,
  },
  welcomeContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 20,
    color: '#666',
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: 40,
  },
  featureList: {
    width: '100%',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
  },
  featureText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 15,
  },
  continueButton: {
    backgroundColor: '#4CAF50',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  continueButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginRight: 10,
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
  formContainer: {
    flex: 1,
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
  forgotPassword: {
    alignItems: 'center',
    marginTop: 20,
  },
  forgotPasswordText: {
    fontSize: 16,
    color: '#2196F3',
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