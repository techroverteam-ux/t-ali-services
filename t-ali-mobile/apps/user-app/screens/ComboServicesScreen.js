import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ComboServicesScreen({ navigation }) {
  const [selectedCombo, setSelectedCombo] = useState(null);

  const comboServices = [
    {
      id: 'food-delivery',
      title: 'Food + Delivery',
      description: 'Order food with delivery in one go',
      services: ['Food', 'Payment', 'Delivery', 'Tracking'],
      price: 'From ₹150',
      icon: 'restaurant',
      color: '#FF6B6B'
    },
    {
      id: 'home-service',
      title: 'Home Service + Payment',
      description: 'Book service with advance payment',
      services: ['Home Service', 'Payment', 'Scheduling'],
      price: 'From ₹200',
      icon: 'home',
      color: '#4ECDC4'
    },
    {
      id: 'dinner-movie',
      title: 'Dinner + Movie',
      description: 'Complete evening entertainment package',
      services: ['Restaurant', 'Movie Tickets', 'Payment'],
      price: 'From ₹800',
      icon: 'film',
      color: '#45B7D1'
    },
    {
      id: 'beauty-travel',
      title: 'Beauty + Hotel',
      description: 'Spa treatment with hotel booking',
      services: ['Beauty', 'Hotel', 'Payment'],
      price: 'From ₹2000',
      icon: 'bed',
      color: '#96CEB4'
    }
  ];

  const handleComboSelect = async (combo) => {
    setSelectedCombo(combo.id);
    
    try {
      // Navigate to specific combo flow
      switch (combo.id) {
        case 'food-delivery':
          navigation.navigate('FoodDeliveryFlow');
          break;
        case 'home-service':
          navigation.navigate('HomeServiceFlow');
          break;
        case 'dinner-movie':
          navigation.navigate('DinnerMovieFlow');
          break;
        case 'beauty-travel':
          navigation.navigate('BeautyTravelFlow');
          break;
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to start combo service');
    }
  };

  const renderComboCard = (combo) => (
    <TouchableOpacity
      key={combo.id}
      style={[styles.comboCard, { borderLeftColor: combo.color }]}
      onPress={() => handleComboSelect(combo)}
    >
      <View style={styles.comboHeader}>
        <View style={[styles.iconContainer, { backgroundColor: combo.color }]}>
          <Ionicons name={combo.icon} size={24} color="white" />
        </View>
        <View style={styles.comboInfo}>
          <Text style={styles.comboTitle}>{combo.title}</Text>
          <Text style={styles.comboPrice}>{combo.price}</Text>
        </View>
      </View>
      
      <Text style={styles.comboDescription}>{combo.description}</Text>
      
      <View style={styles.servicesList}>
        {combo.services.map((service, index) => (
          <View key={index} style={styles.serviceTag}>
            <Text style={styles.serviceText}>{service}</Text>
          </View>
        ))}
      </View>
      
      <View style={styles.comboFooter}>
        <Text style={styles.bookNowText}>Book Complete Package</Text>
        <Ionicons name="arrow-forward" size={20} color={combo.color} />
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Combo Services</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Complete Service Packages</Text>
        <Text style={styles.sectionSubtitle}>
          Book multiple services together and save time & money
        </Text>

        {comboServices.map(renderComboCard)}

        <View style={styles.benefitsSection}>
          <Text style={styles.benefitsTitle}>Why Choose Combo Services?</Text>
          
          <View style={styles.benefitItem}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <Text style={styles.benefitText}>Single payment for all services</Text>
          </View>
          
          <View style={styles.benefitItem}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <Text style={styles.benefitText}>Coordinated scheduling</Text>
          </View>
          
          <View style={styles.benefitItem}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <Text style={styles.benefitText}>Better pricing deals</Text>
          </View>
          
          <View style={styles.benefitItem}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <Text style={styles.benefitText}>Unified tracking & support</Text>
          </View>
        </View>
      </View>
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
  content: {
    padding: 20
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5
  },
  sectionSubtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 25
  },
  comboCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4
  },
  comboHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center'
  },
  comboInfo: {
    flex: 1,
    marginLeft: 15
  },
  comboTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333'
  },
  comboPrice: {
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: '600',
    marginTop: 2
  },
  comboDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    lineHeight: 20
  },
  servicesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15
  },
  serviceTag: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
    marginBottom: 8
  },
  serviceText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500'
  },
  comboFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0'
  },
  bookNowText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333'
  },
  benefitsSection: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginTop: 20
  },
  benefitsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12
  },
  benefitText: {
    fontSize: 16,
    color: '#666',
    marginLeft: 10
  }
});