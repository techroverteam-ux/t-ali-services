import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  FlatList,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CATEGORIES = [
  { id: 'home_services', name: 'Home Services', icon: 'home', color: '#FF6B6B' },
  { id: 'food_dining', name: 'Food & Dining', icon: 'restaurant', color: '#4ECDC4' },
  { id: 'shopping_retail', name: 'Shopping', icon: 'storefront', color: '#45B7D1' },
  { id: 'automotive', name: 'Automotive', icon: 'car', color: '#96CEB4' },
  { id: 'health_medicine', name: 'Healthcare', icon: 'medical', color: '#FFEAA7' },
  { id: 'beauty_personal_care', name: 'Beauty', icon: 'cut', color: '#DDA0DD' },
  { id: 'professional_services', name: 'Professional', icon: 'briefcase', color: '#98D8C8' },
  { id: 'education_training', name: 'Education', icon: 'school', color: '#F7DC6F' }
];

export default function HomeScreen({ navigation, user }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [nearbyBusinesses, setNearbyBusinesses] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadNearbyBusinesses();
  }, []);

  const loadNearbyBusinesses = async () => {
    try {
      setLoading(true);
      // Get user location and fetch nearby businesses
      const response = await fetch('/api/guest/businesses?lat=26.2389&lng=73.0243'); // Jodhpur coordinates
      const businesses = await response.json();
      setNearbyBusinesses(businesses.slice(0, 5));
    } catch (error) {
      console.error('Error loading businesses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigation.navigate('Search', { query: searchQuery });
    }
  };

  const handleCategoryPress = (category) => {
    navigation.navigate('CategoryList', { category });
  };

  const handleBusinessPress = (business) => {
    navigation.navigate('BusinessDetail', { businessId: business.id });
  };

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={[styles.categoryCard, { backgroundColor: item.color }]}
      onPress={() => handleCategoryPress(item)}
    >
      <Ionicons name={item.icon} size={32} color="white" />
      <Text style={styles.categoryText}>{item.name}</Text>
    </TouchableOpacity>
  );

  const renderBusiness = ({ item }) => (
    <TouchableOpacity
      style={styles.businessCard}
      onPress={() => handleBusinessPress(item)}
    >
      <Image source={{ uri: item.images[0] || 'https://via.placeholder.com/100' }} style={styles.businessImage} />
      <View style={styles.businessInfo}>
        <Text style={styles.businessName}>{item.name}</Text>
        <Text style={styles.businessCategory}>{item.category}</Text>
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={16} color="#FFD700" />
          <Text style={styles.rating}>{item.rating || 'New'}</Text>
          <Text style={styles.distance}>• 2.5 km</Text>
        </View>
        <Text style={[styles.status, { color: item.status === 'open' ? '#4CAF50' : '#F44336' }]}>
          {item.status === 'open' ? 'Open Now' : 'Closed'}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.locationContainer}>
          <Ionicons name="location" size={20} color="#666" />
          <Text style={styles.locationText}>Jodhpur, Rajasthan</Text>
        </View>
        {user && (
          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <Ionicons name="person-circle" size={32} color="#007AFF" />
          </TouchableOpacity>
        )}
      </View>

      {/* Welcome Message */}
      <View style={styles.welcomeContainer}>
        <Text style={styles.welcomeText}>
          {user ? `Welcome back, ${user.name}!` : 'Welcome to Jodhpur SuperApp'}
        </Text>
        <Text style={styles.subtitleText}>Find local services & shops near you</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for shops, services, restaurants..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
          />
          <TouchableOpacity onPress={() => Alert.alert('Voice Search', 'Voice search coming soon!')}>
            <Ionicons name="mic" size={20} color="#007AFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Quick Actions */}
      {user && (
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.quickActionButton}>
            <Ionicons name="refresh" size={24} color="#007AFF" />
            <Text style={styles.quickActionText}>Book Again</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton}>
            <Ionicons name="time" size={24} color="#007AFF" />
            <Text style={styles.quickActionText}>My Orders</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton}>
            <Ionicons name="heart" size={24} color="#007AFF" />
            <Text style={styles.quickActionText}>Favorites</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Browse Categories</Text>
        <FlatList
          data={CATEGORIES}
          renderItem={renderCategory}
          keyExtractor={(item) => item.id}
          numColumns={2}
          scrollEnabled={false}
          contentContainerStyle={styles.categoriesGrid}
        />
      </View>

      {/* Nearby Businesses */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nearby Businesses</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Search')}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={nearbyBusinesses}
          renderItem={renderBusiness}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.businessList}
        />
      </View>

      {/* Guest Mode Banner */}
      {!user && (
        <View style={styles.guestBanner}>
          <Text style={styles.guestBannerText}>Sign up to book services & track orders</Text>
          <TouchableOpacity
            style={styles.signupButton}
            onPress={() => navigation.navigate('Auth')}
          >
            <Text style={styles.signupButtonText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      )}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
    backgroundColor: 'white'
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  locationText: {
    marginLeft: 5,
    fontSize: 16,
    color: '#666'
  },
  welcomeContainer: {
    padding: 20,
    backgroundColor: 'white'
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333'
  },
  subtitleText: {
    fontSize: 16,
    color: '#666',
    marginTop: 5
  },
  searchContainer: {
    padding: 20,
    backgroundColor: 'white'
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    backgroundColor: 'white',
    marginTop: 10
  },
  quickActionButton: {
    alignItems: 'center'
  },
  quickActionText: {
    marginTop: 5,
    fontSize: 12,
    color: '#007AFF'
  },
  section: {
    backgroundColor: 'white',
    marginTop: 10,
    padding: 20
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333'
  },
  seeAllText: {
    color: '#007AFF',
    fontSize: 16
  },
  categoriesGrid: {
    gap: 10
  },
  categoryCard: {
    flex: 1,
    aspectRatio: 1.5,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5
  },
  categoryText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 8,
    textAlign: 'center'
  },
  businessList: {
    paddingRight: 20
  },
  businessCard: {
    width: 200,
    backgroundColor: '#f8f9fa',
    borderRadius: 15,
    marginRight: 15,
    overflow: 'hidden'
  },
  businessImage: {
    width: '100%',
    height: 120,
    backgroundColor: '#e0e0e0'
  },
  businessInfo: {
    padding: 12
  },
  businessName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333'
  },
  businessCategory: {
    fontSize: 14,
    color: '#666',
    marginTop: 2
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5
  },
  rating: {
    marginLeft: 3,
    fontSize: 14,
    color: '#666'
  },
  distance: {
    fontSize: 14,
    color: '#666'
  },
  status: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 5
  },
  guestBanner: {
    backgroundColor: '#007AFF',
    margin: 20,
    padding: 20,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  guestBannerText: {
    color: 'white',
    fontSize: 16,
    flex: 1
  },
  signupButton: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20
  },
  signupButtonText: {
    color: '#007AFF',
    fontWeight: 'bold'
  }
});