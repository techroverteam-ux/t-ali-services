# Jodhpur SuperApp - Local Marketplace Platform

## 🎯 Overview
A comprehensive local marketplace super app for Jodhpur, combining directory + marketplace + booking + payments + tracking. Designed for easy adoption by first-time smartphone users with guest mode, voice search, and category-based navigation.

## 🏗️ Architecture

### Apps
- **user-app**: React Native (Expo) - Customer app with marketplace features
- **business-app**: React Native (Expo) - Business owner dashboard for order management
- **admin-panel**: Next.js - Admin dashboard for marketplace monitoring

### Services
- **api-gateway**: Node.js + Express - Main API with marketplace features
- **doctor**: Microservice for medical appointments (legacy)
- **home**: Microservice for home care services (legacy)
- **laundry**: Microservice for laundry services (legacy)

### Shared
- **models**: TypeScript interfaces for data consistency
- **utils**: Common utilities (encryption, payment)
- **middlewares**: Authentication and security
- **constants**: Service type definitions

## 🚨 Safety Features

### Real-Time Tracking
- Provider location updates every minute
- Automatic alerts if location not updated for 5+ minutes
- Live tracking visible to users and emergency contacts

### Emergency Alert System
- One-tap emergency button in all apps
- Automatic notification to emergency contacts
- Admin dashboard receives immediate alerts
- SMS notifications to registered emergency numbers

### Safety Monitoring
- Continuous monitoring of active bookings
- Automated safety checks and alerts
- Provider status tracking (online/offline)
- Location timeout detection

## 👥 User Roles

### Customers (Primary Users)
- **Guest Mode**: Browse without signup for easy adoption
- **OTP Authentication**: Phone-based login (no passwords)
- **Category Navigation**: 19 main categories with subcategories
- **Voice Search**: Easy search for first-time smartphone users
- **Order Tracking**: Real-time status updates

### Business Owners
- **Easy Registration**: Simple onboarding with KYC verification
- **Order Management**: Accept/decline orders, update status
- **Digital Presence**: Online store without technical complexity
- **Analytics**: Revenue tracking and customer insights

### Administrators
- **Business Verification**: Approve new business registrations
- **Marketplace Monitoring**: Track orders, users, and businesses
- **Safety Oversight**: Emergency monitoring system (inherited)
- **Platform Analytics**: Growth metrics and insights

## 🔧 Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB
- Expo CLI
- React Native development environment

### Quick Start

1. **API Gateway**
```bash
cd services/api-gateway
npm install
cp .env.example .env
npm run dev
```

2. **Customer App**
```bash
cd apps/user-app
npm install
expo start
```

3. **Business App**
```bash
cd apps/business-app
npm install
expo start
```

4. **Admin Panel**
```bash
cd apps/admin-panel
npm install
npm run dev
```

See [MARKETPLACE_SETUP.md](MARKETPLACE_SETUP.md) for detailed setup guide.

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/send-otp` - Send OTP to phone
- `POST /api/auth/verify-otp` - Verify OTP and login
- `POST /api/auth/register` - Email/password registration
- `POST /api/auth/login` - Email/password login

### Marketplace
- `GET /api/marketplace/categories` - Get all categories
- `GET /api/marketplace/search` - Search businesses
- `POST /api/marketplace/business/register` - Register business
- `POST /api/marketplace/order` - Create order
- `GET /api/marketplace/orders` - Get user orders
- `PUT /api/marketplace/order/:id/status` - Update order status

### Guest Mode
- `GET /api/guest/businesses` - Browse without authentication

### Real-Time Events (Socket.IO)
- `new_order` - New order notifications
- `order_update` - Order status updates
- `emergency_alert` - Emergency notifications (inherited)

## 🎨 UI/UX Design Principles

### First-Time Smartphone User Friendly
- **3-Click Rule**: Any action within 3 clicks
- **Guest Mode**: Browse without signup
- **Voice Search**: Easy search with microphone button
- **Category Icons**: Clear, universally recognizable symbols
- **Simple Navigation**: Bottom tabs with clear labels

### Accessibility Features
- **Large Touch Targets**: Easy to tap buttons (44px+)
- **Clear Labels**: Descriptive text for all actions
- **Multi-Language**: Hindi, English, Marwari support
- **Offline Browsing**: Cached data for poor connectivity
- **Quick Actions**: Book Again, Call Now buttons

## 🔒 Security Features

### Data Protection
- JWT token authentication
- Password hashing with bcrypt
- Secure API endpoints
- Input validation and sanitization

### Privacy
- Location data encrypted in transit
- Emergency contact information secured
- User data anonymization options
- GDPR compliance ready

## 📱 Mobile Features

### Customer App Features
- **Guest Browsing**: Explore without signup
- **OTP Login**: Phone-based authentication
- **Category Search**: 19 main categories
- **Location Search**: Find nearby businesses
- **Order Tracking**: Real-time status updates
- **Reviews**: Rate and review businesses
- **Multiple Addresses**: Save home, work locations
- **Payment Options**: UPI, Card, Wallet, COD

### Business App Features
- **Order Management**: Accept/decline orders
- **Status Control**: Online/offline toggle
- **Product Catalog**: Manage services and products
- **Analytics Dashboard**: Revenue and order tracking
- **Business Profile**: Hours, contact, verification
- **Real-time Notifications**: New order alerts

## 🚀 Deployment

### Production Setup
1. Configure MongoDB Atlas
2. Set up Twilio for OTP service
3. Configure Razorpay for payments
4. Deploy API Gateway to cloud
5. Build and deploy mobile apps
6. Set up push notifications

### Environment Variables
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/jodhpur-superapp
JWT_SECRET=your_jwt_secret
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

## 📊 Monitoring

### Business Metrics
- Order completion rates
- Business onboarding success
- Customer acquisition and retention
- Revenue per transaction
- Category-wise performance

### Performance Metrics
- API response times
- Mobile app performance
- Search accuracy and speed
- Payment success rates
- User engagement metrics

## 🤝 Contributing

1. Follow marketplace design principles
2. Maintain accessibility for first-time users
3. Test with local Jodhpur businesses
4. Ensure payment security
5. Document business onboarding process

## 🏪 Categories Supported

1. **Home Services** - Plumbers, Electricians, Cleaning
2. **Food & Dining** - Restaurants, Cafes, Sweet Shops
3. **Shopping & Retail** - Clothing, Electronics, Groceries
4. **Automotive** - Repair, Car Wash, Parts
5. **Health & Medicine** - Doctors, Pharmacies, Clinics
6. **Professional Services** - Lawyers, Accountants, IT
7. **Beauty & Personal Care** - Salons, Spas, Parlors
8. **Travel & Hospitality** - Hotels, Travel Agents
9. **Entertainment & Recreation** - Movies, Parks, Events
10. **Education & Training** - Schools, Tutoring, Courses
11. **Real Estate** - Agents, Property Management
12. **Finance & Legal** - Banks, Insurance, Legal Services
13. **Arts & Culture** - Galleries, Cultural Centers
14. **Technology & Electronics** - Repair, Sales, Services
15. **Community & Government** - Offices, Services
16. **Religion & Spirituality** - Temples, Religious Services
17. **Agriculture & Environment** - Farming, Nurseries
18. **Industrial & Construction** - Contractors, Suppliers
19. **Transport & Logistics** - Delivery, Logistics

## 🎯 Business Model

### Revenue Streams
1. **Commission**: 3-5% on transactions
2. **Subscription**: Premium business listings
3. **Advertising**: Promoted listings
4. **Delivery**: Delivery service charges
5. **Payment Processing**: Transaction fees

### Growth Strategy
- **Phase 1**: Jodhpur launch (100+ businesses, 1000+ users)
- **Phase 2**: Rajasthan expansion (Jaipur, Udaipur, Kota)
- **Phase 3**: Pan-India scaling with advanced features

### Value Proposition
- **Customers**: One app for all local needs
- **Businesses**: Digital presence without complexity
- **City**: Economic digitization and growth

## 📋 Testing

### Marketplace Feature Testing
- OTP authentication flow
- Guest mode browsing
- Business registration process
- Order placement and tracking
- Payment processing
- Search functionality

### User Experience Testing
- First-time smartphone user sessions
- Local business owner feedback
- Performance on budget devices
- Offline functionality testing
- Multi-language support