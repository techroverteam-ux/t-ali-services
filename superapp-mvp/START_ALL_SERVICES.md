# Start All Services - Jodhpur SuperApp

## 🚀 Quick Start All Services

### Terminal 1 - API Gateway
```bash
cd services/api-gateway
npm install
npm run dev
# Runs on http://localhost:3000
```

### Terminal 2 - Doctor Service
```bash
cd services/doctor
npm install
npm start
# Runs on http://localhost:3001
```

### Terminal 3 - Home Service
```bash
cd services/home
npm install
npm start
# Runs on http://localhost:3002
```

### Terminal 4 - Laundry Service
```bash
cd services/laundry
npm install
npm start
# Runs on http://localhost:3003
```

### Terminal 5 - Payment Service
```bash
cd services/payment
npm install
npm start
# Runs on http://localhost:3004
```

### Terminal 6 - Notification Service
```bash
cd services/notification
npm install
npm start
# Runs on http://localhost:3005
```

### Terminal 7 - Delivery Service
```bash
cd services/delivery
npm install
npm start
# Runs on http://localhost:3006
```

### Terminal 8 - Food Service
```bash
cd services/food
npm install
npm start
# Runs on http://localhost:3007
```

### Terminal 9 - Automotive Service
```bash
cd services/automotive
npm install
npm start
# Runs on http://localhost:3008
```

### Terminal 10 - Beauty Service
```bash
cd services/beauty
npm install
npm start
# Runs on http://localhost:3009
```

### Terminal 11 - Education Service
```bash
cd services/education
npm install
npm start
# Runs on http://localhost:3010
```

### Terminal 12 - Shopping Service
```bash
cd services/shopping
npm install
npm start
# Runs on http://localhost:3011
```

### Terminal 13 - Travel Service
```bash
cd services/travel
npm install
npm start
# Runs on http://localhost:3012
```

### Terminal 14 - Entertainment Service
```bash
cd services/entertainment
npm install
npm start
# Runs on http://localhost:3013
```

### Terminal 15 - Real Estate Service
```bash
cd services/real-estate
npm install
npm start
# Runs on http://localhost:3014
```

### Terminal 16 - Finance Service
```bash
cd services/finance
npm install
npm start
# Runs on http://localhost:3015
```

### Terminal 17 - Technology Service
```bash
cd services/technology
npm install
npm start
# Runs on http://localhost:3016
```

### Terminal 18 - Customer App
```bash
cd apps/user-app
npm install
expo start
```

### Terminal 19 - Business App
```bash
cd apps/business-app
npm install
expo start
```

### Terminal 20 - Delivery Partner App
```bash
cd apps/provider-app
npm install
expo start
```

### Terminal 21 - Admin Panel
```bash
cd apps/admin-panel
npm install
npm run dev
# Runs on http://localhost:3001
```

## 📋 Service Endpoints

| Service | Port | Endpoints |
|---------|------|-----------|
| API Gateway | 3000 | `/api/*` |
| Doctor | 3001 | `/appointments`, `/book` |
| Home | 3002 | `/services`, `/book` |
| Laundry | 3003 | `/services`, `/order` |
| Payment | 3004 | `/process`, `/status` |
| Notification | 3005 | `/send`, `/sms` |
| Delivery | 3006 | `/partners`, `/assign`, `/track` |
| Food | 3007 | `/restaurants`, `/order` |
| Automotive | 3008 | `/services`, `/book` |
| Beauty | 3009 | `/salons`, `/appointment` |
| Education | 3010 | `/tutors`, `/enroll` |
| Shopping | 3011 | `/stores`, `/order` |
| Travel | 3012 | `/hotels`, `/book` |
| Entertainment | 3013 | `/events`, `/book` |
| Real Estate | 3014 | `/properties`, `/inquiry` |
| Finance | 3015 | `/services`, `/apply` |
| Technology | 3016 | `/services`, `/book` |

## 🔧 One-Command Setup (Optional)

Create a script to start all services:

```bash
#!/bin/bash
# start-all.sh

# Start all services in background
cd services/api-gateway && npm run dev &
cd services/doctor && npm start &
cd services/home && npm start &
cd services/laundry && npm start &
cd services/payment && npm start &
cd services/notification && npm start &
cd services/delivery && npm start &

echo "All services started!"
echo "API Gateway: http://localhost:3000"
echo "Check logs in respective terminal windows"
```

Make executable: `chmod +x start-all.sh`
Run: `./start-all.sh`