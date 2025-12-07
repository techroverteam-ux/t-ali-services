# Jodhpur SuperApp Marketplace - Setup Guide

## 🚀 Quick Start

### 1. API Gateway Setup
```bash
cd services/api-gateway
npm install
cp .env.example .env
# Configure MongoDB URI and other environment variables
npm run dev
```

### 2. Customer App Setup
```bash
cd apps/user-app
npm install
expo start
```

### 3. Business Owner App Setup
```bash
cd apps/business-app
npm install
expo start
```

### 4. Admin Panel Setup
```bash
cd apps/admin-panel
npm install
npm run dev
```

## 🏪 Marketplace Features

### Customer Features
- **Guest Mode**: Browse without signup
- **OTP Authentication**: Phone-based login
- **Category Search**: 19 main categories with subcategories
- **Location-based Search**: Find nearby businesses
- **Order Tracking**: Real-time order status updates
- **Reviews & Ratings**: Rate businesses and services
- **Multiple Addresses**: Save home, work, other addresses
- **Payment Options**: UPI, Card, Wallet, COD

### Business Owner Features
- **Business Registration**: KYC verification with documents
- **Order Management**: Accept/reject orders, update status
- **Product/Service Catalog**: Manage offerings with prices
- **Business Hours**: Set working hours for each day
- **Analytics Dashboard**: Revenue, orders, ratings tracking
- **Online/Offline Status**: Control availability

### Admin Features
- **Business Verification**: Approve new businesses
- **Order Monitoring**: Track all marketplace orders
- **User Management**: Manage customers and business owners
- **Analytics**: Platform-wide metrics and insights
- **Safety Alerts**: Emergency monitoring system

## 📱 Mobile Apps Architecture

### User App Navigation
```
Home (Categories, Search, Nearby)
├── Search Results
├── Business Detail
├── Order Placement
├── Order Tracking
└── Profile Management

Guest Mode Available ✓
OTP Authentication ✓
Voice Search Ready ✓
```

### Business App Navigation
```
Dashboard (Stats, Quick Actions)
├── Order Management
├── Product/Service Management
├── Business Profile
└── Analytics

Real-time Order Notifications ✓
Status Management ✓
Revenue Tracking ✓
```

## 🗂️ Categories & Subcategories

### 1. Home Services
- Plumbers, Electricians, HVAC, Cleaning, Pest Control
- Landscaping, Movers, Painters, Carpenters, Roofing
- Appliance Repair, Locksmiths, Security Installation

### 2. Food & Dining
- Restaurants, Cafes, Bars, Fast Food, Bakeries
- Food Trucks, Catering, Grocery Stores, Butchers
- Liquor Stores, Farmers Markets, Dessert Shops

### 3. Shopping & Retail
- Clothing, Department Stores, Jewelry, Bookstores
- Electronics, Furniture, Sporting Goods, Toy Stores
- Pet Stores, Hardware, Florists, Shopping Malls

### 4. Automotive
- Car Dealers, Auto Repair, Car Wash, Tire Shops
- Auto Parts, Towing Services, Gas Stations
- Vehicle Inspection, Auto Body, Car Rental

### 5. Health & Medicine
- Hospitals, Doctors, Dentists, Urgent Care, Pharmacies
- Optometrists, Mental Health, Physical Therapy
- Chiropractors, Veterinarians, Alternative Medicine

## 🔧 API Endpoints

### Authentication
```
POST /api/auth/send-otp        # Send OTP to phone
POST /api/auth/verify-otp      # Verify OTP and login
POST /api/auth/register        # Email/password registration
POST /api/auth/login           # Email/password login
```

### Marketplace
```
GET  /api/marketplace/categories           # Get all categories
GET  /api/marketplace/search              # Search businesses
GET  /api/marketplace/business/:id        # Get business details
POST /api/marketplace/business/register   # Register new business
POST /api/marketplace/order               # Create order
GET  /api/marketplace/orders              # Get user orders
PUT  /api/marketplace/order/:id/status    # Update order status
POST /api/marketplace/review              # Add review
```

### Guest Mode
```
GET /api/guest/businesses     # Browse businesses without auth
GET /api/guest/categories     # Get categories for guest users
```

## 🛡️ Security Features

### User Security
- OTP-based authentication (no password hassle)
- Masked phone numbers between customers and merchants
- Secure payment processing with PCI compliance
- End-to-end encryption for sensitive data

### Business Security
- KYC verification (Aadhaar, GST, License)
- Document verification for business registration
- Escrow payments (merchants paid after service completion)
- Fraud detection for suspicious activities

### Platform Security
- Rate limiting on API endpoints
- Input validation and sanitization
- JWT token authentication
- Secure file upload for business documents

## 📊 Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  phone: String (unique),
  email: String,
  role: 'customer' | 'business_owner' | 'delivery_partner' | 'admin',
  isGuest: Boolean,
  addresses: [AddressSchema],
  preferences: {
    language: 'hindi' | 'english' | 'marwari',
    notifications: Boolean,
    location: Boolean
  },
  loyaltyPoints: Number,
  createdAt: Date
}
```

### Businesses Collection
```javascript
{
  _id: ObjectId,
  name: String,
  category: String,
  subcategory: String,
  ownerId: ObjectId,
  address: {
    street: String,
    area: String,
    city: String,
    coordinates: [Number] // [lng, lat] for geospatial queries
  },
  services: [ServiceSchema],
  products: [ProductSchema],
  rating: Number,
  reviewCount: Number,
  status: 'open' | 'closed' | 'busy' | 'temporarily_closed',
  isVerified: Boolean,
  documents: {
    gst: String,
    license: String,
    aadhaar: String
  }
}
```

### Orders Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  businessId: ObjectId,
  items: [OrderItemSchema],
  totalAmount: Number,
  status: 'pending' | 'confirmed' | 'preparing' | 'delivered' | 'cancelled',
  paymentMethod: 'upi' | 'card' | 'wallet' | 'cod',
  deliveryAddress: AddressSchema,
  tracking: [TrackingUpdateSchema],
  createdAt: Date
}
```

## 🌐 Environment Variables

```env
# API Gateway
PORT=3000
MONGODB_URI=mongodb://localhost:27017/jodhpur-superapp
JWT_SECRET=your_jwt_secret_key

# SMS Service (for OTP)
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token

# Payment Gateway
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret

# File Upload
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
```

## 🚀 Deployment Checklist

### Production Setup
- [ ] Configure MongoDB Atlas cluster
- [ ] Set up Twilio for SMS/OTP service
- [ ] Configure Razorpay for payments
- [ ] Set up Cloudinary for image uploads
- [ ] Deploy API Gateway to cloud service (AWS/Heroku)
- [ ] Build and deploy mobile apps to app stores
- [ ] Configure push notifications (Firebase)
- [ ] Set up monitoring and logging
- [ ] Configure SSL certificates
- [ ] Set up backup and recovery

### Testing Checklist
- [ ] OTP authentication flow
- [ ] Guest mode browsing
- [ ] Business registration and verification
- [ ] Order placement and tracking
- [ ] Payment processing
- [ ] Real-time notifications
- [ ] Location-based search
- [ ] Review and rating system

## 📈 Growth Strategy

### Phase 1: Jodhpur Launch
- Focus on 5 key categories: Food, Home Services, Shopping, Healthcare, Automotive
- Onboard 100+ local businesses
- Target 1000+ active users in first month

### Phase 2: Rajasthan Expansion
- Expand to Jaipur, Udaipur, Kota
- Add more categories: Education, Real Estate, Professional Services
- Implement delivery partner network

### Phase 3: Pan-India
- Scale to major cities across India
- Add advanced features: AI recommendations, voice search
- Integrate with government services and utilities

## 🤝 Business Model

### Revenue Streams
1. **Commission**: 3-5% on each transaction
2. **Subscription**: Premium business listings
3. **Advertising**: Promoted business listings
4. **Delivery**: Delivery charges for products
5. **Payment Gateway**: Transaction processing fees

### Value Proposition
- **For Customers**: One app for all local needs
- **For Businesses**: Digital presence without technical complexity
- **For City**: Economic digitization and growth

## 📞 Support & Contact

### For Businesses
- Business registration support
- Technical assistance
- Payment and settlement queries

### For Customers
- Order support and tracking
- Payment issues
- App usage help

### Emergency Features
- Emergency contact system (inherited from elderly-focused design)
- Safety monitoring for service providers
- Real-time location tracking during service delivery