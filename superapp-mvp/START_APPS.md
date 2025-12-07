# 🚀 SuperApp - Quick Start Guide

## Prerequisites
```bash
# Install Node.js (18+)
# Install Expo CLI
npm install -g @expo/cli

# Install React Native CLI (optional)
npm install -g react-native-cli
```

## 🔧 Setup & Installation

### 1. API Gateway (Backend)
```bash
cd services/api-gateway
npm install
cp .env.example .env
npm run dev
```
**Runs on:** http://localhost:3000

### 2. User App (React Native + Expo)
```bash
cd apps/user-app
npm install
expo start
```
**Access:** Scan QR code with Expo Go app

### 3. Provider App (React Native + Expo)
```bash
cd apps/provider-app
npm install
expo start
```
**Access:** Scan QR code with Expo Go app

### 4. Admin Panel (Next.js)
```bash
cd apps/admin-panel
npm install
npm run dev
```
**Runs on:** http://localhost:3000

## 📱 Quick Start Commands

### Start All Services (Run in separate terminals)

**Terminal 1 - API Gateway:**
```bash
cd /Users/ashokverma/Documents/TechRover/GBS/superapp-mvp/services/api-gateway
npm install && npm run dev
```

**Terminal 2 - User App:**
```bash
cd /Users/ashokverma/Documents/TechRover/GBS/superapp-mvp/apps/user-app
npm install && expo start
```

**Terminal 3 - Provider App:**
```bash
cd /Users/ashokverma/Documents/TechRover/GBS/superapp-mvp/apps/provider-app
npm install && expo start
```

**Terminal 4 - Admin Panel:**
```bash
cd /Users/ashokverma/Documents/TechRover/GBS/superapp-mvp/apps/admin-panel
npm install && npm run dev
```

## 🎯 Testing the Apps

### User App Features:
- ✅ Welcome screen for first-time users
- ✅ Login/Signup with elderly-friendly UI
- ✅ Service booking (Doctor, Home Care, Laundry)
- ✅ Emergency button and alerts
- ✅ Large buttons and text for accessibility

### Provider App Features:
- ✅ Provider welcome and login
- ✅ Dashboard with booking management
- ✅ Real-time location tracking toggle
- ✅ Earnings tracking
- ✅ Emergency alert system

### Admin Panel Features:
- ✅ Secure admin authentication
- ✅ Unified dashboard with metrics
- ✅ User and provider management
- ✅ Security monitoring
- ✅ Emergency override controls

## 🔧 Troubleshooting

### Common Issues:

**Expo App Issues:**
```bash
# Clear Expo cache
expo start --clear

# Reset Metro bundler
expo start --reset-cache
```

**Node Modules Issues:**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

**Port Conflicts:**
```bash
# Kill processes on port 3000
lsof -ti:3000 | xargs kill -9

# Use different port
PORT=3001 npm run dev
```

## 📊 App URLs

- **API Gateway:** http://localhost:3000
- **Admin Panel:** http://localhost:3000 (or 3001 if conflict)
- **User App:** Expo Go app (scan QR)
- **Provider App:** Expo Go app (scan QR)

## 🎮 Demo Credentials

### User App:
- Email: user@demo.com
- Password: demo123

### Provider App:
- Email: provider@demo.com
- Password: demo123

### Admin Panel:
- Email: admin@superapp.com
- Password: admin123

## 📱 Mobile Testing

1. Install **Expo Go** on your phone
2. Start user-app or provider-app
3. Scan QR code from terminal
4. Test elderly-friendly features:
   - Large buttons and text
   - Emergency alerts
   - Voice assistance (simulated)
   - Simple navigation

## 🚨 Emergency Features Testing

1. **Emergency Button:** Tap red emergency button
2. **Location Tracking:** Enable in provider app
3. **Safety Alerts:** Test timeout scenarios
4. **Admin Monitoring:** Check unified dashboard

## 🔄 Development Workflow

1. **Start API Gateway first** (backend services)
2. **Start mobile apps** (user and provider)
3. **Start admin panel** (monitoring dashboard)
4. **Test cross-platform features** (booking flow)
5. **Monitor real-time features** (tracking, alerts)

Ready to run! 🎉