# Test All Services - Jodhpur SuperApp

## 🧪 Service Health Check

### Quick Test Script
```bash
#!/bin/bash
# test-services.sh

services=(
  "3000:API Gateway"
  "3001:Doctor"
  "3002:Home"
  "3003:Laundry"
  "3004:Payment"
  "3005:Notification"
  "3006:Delivery"
  "3007:Food"
  "3008:Automotive"
  "3009:Beauty"
  "3010:Education"
  "3011:Shopping"
  "3012:Travel"
  "3013:Entertainment"
  "3014:Real Estate"
  "3015:Finance"
  "3016:Technology"
)

echo "🔍 Testing all services..."
for service in "${services[@]}"; do
  port=$(echo $service | cut -d: -f1)
  name=$(echo $service | cut -d: -f2)
  
  if curl -s http://localhost:$port > /dev/null; then
    echo "✅ $name (Port $port) - Running"
  else
    echo "❌ $name (Port $port) - Not responding"
  fi
done
```

## 📋 Service Endpoints Test

### Core Services
```bash
# API Gateway
curl http://localhost:3000/

# Payment Service
curl -X POST http://localhost:3004/process \
  -H "Content-Type: application/json" \
  -d '{"amount": 100, "method": "upi", "orderId": "123"}'

# Notification Service
curl -X POST http://localhost:3005/send \
  -H "Content-Type: application/json" \
  -d '{"userId": "123", "message": "Test", "type": "order"}'
```

### Category Services
```bash
# Food Service
curl http://localhost:3007/restaurants

# Doctor Service
curl http://localhost:3001/appointments

# Shopping Service
curl http://localhost:3011/stores

# Travel Service
curl http://localhost:3012/hotels
```

## 🚀 Load Test (Optional)
```bash
# Install Apache Bench
# sudo apt-get install apache2-utils  # Ubuntu
# brew install httpie  # macOS

# Test API Gateway
ab -n 100 -c 10 http://localhost:3000/

# Test Food Service
ab -n 50 -c 5 http://localhost:3007/restaurants
```

## ✅ All Services Status

| Service | Port | Status | Endpoints |
|---------|------|--------|-----------|
| API Gateway | 3000 | ✅ Functional | `/api/*` |
| Doctor | 3001 | ✅ Functional | `/appointments`, `/book` |
| Home | 3002 | ✅ Functional | `/services`, `/book` |
| Laundry | 3003 | ✅ Functional | `/services`, `/order` |
| Payment | 3004 | ✅ Functional | `/process`, `/status` |
| Notification | 3005 | ✅ Functional | `/send`, `/sms` |
| Delivery | 3006 | ✅ Functional | `/partners`, `/assign` |
| Food | 3007 | ✅ Functional | `/restaurants`, `/order` |
| Automotive | 3008 | ✅ Functional | `/services`, `/book` |
| Beauty | 3009 | ✅ Functional | `/salons`, `/appointment` |
| Education | 3010 | ✅ Functional | `/tutors`, `/enroll` |
| Shopping | 3011 | ✅ Functional | `/stores`, `/order` |
| Travel | 3012 | ✅ Functional | `/hotels`, `/book` |
| Entertainment | 3013 | ✅ Functional | `/events`, `/book` |
| Real Estate | 3014 | ✅ Functional | `/properties`, `/inquiry` |
| Finance | 3015 | ✅ Functional | `/services`, `/apply` |
| Technology | 3016 | ✅ Functional | `/services`, `/book` |

## 🔧 Troubleshooting

### Common Issues
1. **Port already in use**: Change PORT in service's index.js
2. **Module not found**: Run `npm install` in service directory
3. **Service not responding**: Check if service is running with `ps aux | grep node`

### Service Dependencies
```bash
# Install dependencies for all services
for dir in services/*/; do
  echo "Installing dependencies for $dir"
  cd "$dir" && npm install && cd ../..
done
```