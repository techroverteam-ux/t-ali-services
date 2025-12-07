import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

// Voice Assistant Component
export const VoiceAssistant = ({ onVoiceCommand }) => {
  const [isListening, setIsListening] = useState(false);
  const [pulseAnim] = useState(new Animated.Value(1));

  const startListening = () => {
    setIsListening(true);
    
    // Pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.2, duration: 500, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 500, useNativeDriver: true })
      ])
    ).start();
    
    // Simulate voice recognition
    setTimeout(() => {
      setIsListening(false);
      pulseAnim.setValue(1);
      onVoiceCommand('Book doctor appointment');
    }, 3000);
  };

  return (
    <View style={styles.voiceContainer}>
      <TouchableOpacity onPress={startListening} disabled={isListening}>
        <Animated.View style={[
          styles.voiceButton,
          { transform: [{ scale: pulseAnim }] },
          isListening && styles.voiceButtonActive
        ]}>
          <Ionicons 
            name={isListening ? 'mic' : 'mic-outline'} 
            size={40} 
            color="white" 
          />
        </Animated.View>
      </TouchableOpacity>
      <Text style={styles.voiceText}>
        {isListening ? 'Listening...' : 'Tap to speak'}
      </Text>
    </View>
  );
};

// Large Button Component for Elderly
export const ElderlyButton = ({ title, icon, color, onPress, size = 'large' }) => {
  const buttonSize = size === 'large' ? styles.elderlyButtonLarge : styles.elderlyButtonMedium;
  
  return (
    <TouchableOpacity 
      style={[styles.elderlyButton, buttonSize, { backgroundColor: color }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Ionicons name={icon} size={size === 'large' ? 50 : 35} color="white" />
      <Text style={[styles.elderlyButtonText, size === 'large' ? styles.textLarge : styles.textMedium]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

// Emergency Panic Button
export const PanicButton = ({ onEmergency }) => {
  const [pressed, setPressed] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const handlePress = () => {
    setPressed(true);
    setCountdown(3);
    
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setPressed(false);
          onEmergency();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleCancel = () => {
    setPressed(false);
    setCountdown(0);
  };

  return (
    <View style={styles.panicContainer}>
      {pressed ? (
        <View style={styles.panicCountdown}>
          <Text style={styles.panicCountdownText}>{countdown}</Text>
          <Text style={styles.panicCountdownLabel}>Emergency in</Text>
          <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
            <Text style={styles.cancelButtonText}>CANCEL</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={styles.panicButton} onPress={handlePress}>
          <Ionicons name="warning" size={60} color="white" />
          <Text style={styles.panicButtonText}>EMERGENCY</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

// High Contrast Theme Toggle
export const ThemeToggle = ({ isDarkMode, onToggle }) => {
  return (
    <View style={styles.themeContainer}>
      <Text style={styles.themeLabel}>High Contrast Mode</Text>
      <TouchableOpacity 
        style={[styles.themeToggle, isDarkMode && styles.themeToggleActive]}
        onPress={onToggle}
      >
        <View style={[styles.themeSlider, isDarkMode && styles.themeSliderActive]} />
      </TouchableOpacity>
    </View>
  );
};

// Large Text Input for Elderly
export const ElderlyTextInput = ({ placeholder, value, onChangeText, multiline = false }) => {
  return (
    <View style={styles.inputContainer}>
      <Text style={styles.inputLabel}>{placeholder}</Text>
      <TouchableOpacity style={[styles.elderlyInput, multiline && styles.elderlyInputMultiline]}>
        <Text style={styles.elderlyInputText}>
          {value || `Tap to enter ${placeholder.toLowerCase()}`}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

// Service Status Indicator
export const ServiceStatus = ({ status, serviceName }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'active': return '#4CAF50';
      case 'pending': return '#FF9800';
      case 'completed': return '#2196F3';
      case 'cancelled': return '#f44336';
      default: return '#666';
    }
  };

  return (
    <View style={styles.statusContainer}>
      <View style={[styles.statusDot, { backgroundColor: getStatusColor() }]} />
      <Text style={styles.statusText}>{serviceName}</Text>
      <Text style={[styles.statusLabel, { color: getStatusColor() }]}>
        {status.toUpperCase()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  voiceContainer: {
    alignItems: 'center',
    padding: 20,
  },
  voiceButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  voiceButtonActive: {
    backgroundColor: '#f44336',
  },
  voiceText: {
    fontSize: 18,
    color: '#666',
    marginTop: 10,
    fontWeight: 'bold',
  },
  elderlyButton: {
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  elderlyButtonLarge: {
    width: width * 0.4,
    height: width * 0.4,
    padding: 20,
  },
  elderlyButtonMedium: {
    width: width * 0.3,
    height: width * 0.25,
    padding: 15,
  },
  elderlyButtonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },
  textLarge: {
    fontSize: 20,
  },
  textMedium: {
    fontSize: 16,
  },
  panicContainer: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 1000,
  },
  panicButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f44336',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
  },
  panicButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 5,
  },
  panicCountdown: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#ff1744',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
  },
  panicCountdownText: {
    color: 'white',
    fontSize: 40,
    fontWeight: 'bold',
  },
  panicCountdownLabel: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  cancelButton: {
    position: 'absolute',
    bottom: -40,
    backgroundColor: 'white',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  cancelButtonText: {
    color: '#f44336',
    fontSize: 14,
    fontWeight: 'bold',
  },
  themeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    margin: 15,
    borderRadius: 15,
  },
  themeLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  themeToggle: {
    width: 60,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#ddd',
    justifyContent: 'center',
    padding: 3,
  },
  themeToggleActive: {
    backgroundColor: '#4CAF50',
  },
  themeSlider: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'white',
  },
  themeSliderActive: {
    alignSelf: 'flex-end',
  },
  inputContainer: {
    margin: 15,
  },
  inputLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  elderlyInput: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#ddd',
    minHeight: 60,
    justifyContent: 'center',
  },
  elderlyInputMultiline: {
    minHeight: 120,
    alignItems: 'flex-start',
    paddingTop: 20,
  },
  elderlyInputText: {
    fontSize: 18,
    color: '#333',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    margin: 5,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  statusText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  statusLabel: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});