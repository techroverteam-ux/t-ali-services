const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { Server } = require('socket.io');
const http = require('http');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/superapp', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Models
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  phone: { type: String, unique: true },
  role: { type: String, enum: ['customer', 'business_owner', 'delivery_partner', 'admin'], default: 'customer' },
  isGuest: { type: Boolean, default: false },
  emergencyContacts: [{ name: String, phone: String, relationship: String }],
  addresses: [{
    label: String,
    street: String,
    area: String,
    city: String,
    pincode: String,
    coordinates: { lat: Number, lng: Number },
    isDefault: Boolean
  }],
  preferences: {
    language: { type: String, enum: ['hindi', 'english', 'marwari'], default: 'hindi' },
    notifications: { type: Boolean, default: true },
    location: { type: Boolean, default: true }
  },
  location: { lat: Number, lng: Number },
  isOnline: { type: Boolean, default: false },
  lastSeen: { type: Date, default: Date.now },
  loyaltyPoints: { type: Number, default: 0 }
});

const BookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  serviceType: String,
  status: { type: String, enum: ['pending', 'accepted', 'active', 'completed', 'cancelled'] },
  scheduledAt: Date,
  location: { address: String, lat: Number, lng: Number },
  emergencyAlerted: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

const AlertSchema = new mongoose.Schema({
  bookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
  type: { type: String, enum: ['location_timeout', 'emergency', 'safety_check'] },
  message: String,
  resolved: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

const BusinessSchema = new mongoose.Schema({
  name: String,
  description: String,
  category: String,
  subcategory: String,
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  phone: String,
  email: String,
  address: {
    street: String,
    area: String,
    city: String,
    pincode: String,
    coordinates: {
      type: { type: String, default: 'Point' },
      coordinates: [Number] // [lng, lat]
    }
  },
  images: [String],
  rating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  status: { type: String, enum: ['open', 'closed', 'busy', 'temporarily_closed'], default: 'open' },
  workingHours: {
    monday: { open: String, close: String, isOpen: Boolean },
    tuesday: { open: String, close: String, isOpen: Boolean },
    wednesday: { open: String, close: String, isOpen: Boolean },
    thursday: { open: String, close: String, isOpen: Boolean },
    friday: { open: String, close: String, isOpen: Boolean },
    saturday: { open: String, close: String, isOpen: Boolean },
    sunday: { open: String, close: String, isOpen: Boolean }
  },
  services: [{
    name: String,
    description: String,
    price: Number,
    duration: Number,
    isAvailable: { type: Boolean, default: true }
  }],
  products: [{
    name: String,
    description: String,
    price: Number,
    images: [String],
    category: String,
    inStock: { type: Boolean, default: true },
    quantity: Number
  }],
  isVerified: { type: Boolean, default: false },
  documents: {
    gst: String,
    license: String,
    aadhaar: String
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const OrderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  businessId: { type: mongoose.Schema.Types.ObjectId, ref: 'Business' },
  type: { type: String, enum: ['service', 'product'] },
  items: [{
    id: String,
    type: String,
    name: String,
    price: Number,
    quantity: Number,
    notes: String
  }],
  totalAmount: Number,
  status: { type: String, enum: ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'], default: 'pending' },
  paymentMethod: { type: String, enum: ['upi', 'card', 'wallet', 'cod'] },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
  deliveryAddress: {
    street: String,
    area: String,
    city: String,
    pincode: String,
    coordinates: { lat: Number, lng: Number }
  },
  scheduledAt: Date,
  deliveryPartnerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  tracking: [{
    status: String,
    message: String,
    location: { lat: Number, lng: Number },
    timestamp: { type: Date, default: Date.now }
  }],
  notes: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const ReviewSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  businessId: { type: mongoose.Schema.Types.ObjectId, ref: 'Business' },
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
  rating: { type: Number, min: 1, max: 5 },
  comment: String,
  images: [String],
  response: {
    message: String,
    timestamp: Date
  },
  isVerified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Create geospatial index for location-based queries
BusinessSchema.index({ 'address.coordinates': '2dsphere' });

const User = mongoose.model('User', UserSchema);
const Business = mongoose.model('Business', BusinessSchema);
const Order = mongoose.model('Order', OrderSchema);
const Review = mongoose.model('Review', ReviewSchema);
const Booking = mongoose.model('Booking', BookingSchema);
const Alert = mongoose.model('Alert', AlertSchema);

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.sendStatus(401);
  }

  jwt.verify(token, process.env.JWT_SECRET || 'secret', (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Socket.IO for real-time tracking
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join_booking', (bookingId) => {
    socket.join(bookingId);
  });

  socket.on('location_update', async (data) => {
    const { bookingId, lat, lng, providerId } = data;
    
    // Update provider location
    await User.findByIdAndUpdate(providerId, { 
      location: { lat, lng },
      lastSeen: new Date()
    });

    // Broadcast to all users in booking room
    socket.to(bookingId).emit('provider_location', { lat, lng, timestamp: new Date() });
    
    // Check for safety alerts
    checkSafetyAlerts(bookingId, providerId);
  });

  socket.on('emergency_alert', async (data) => {
    const { bookingId, message } = data;
    const booking = await Booking.findById(bookingId).populate('userId');
    
    // Create alert
    const alert = new Alert({
      bookingId,
      type: 'emergency',
      message: message || 'Emergency alert triggered'
    });
    await alert.save();

    // Notify emergency contacts
    if (booking.userId.emergencyContacts) {
      booking.userId.emergencyContacts.forEach(contact => {
        // Send SMS/notification to emergency contact
        console.log(`Emergency alert sent to ${contact.name}: ${contact.phone}`);
      });
    }

    // Broadcast to admin
    io.emit('admin_alert', {
      type: 'emergency',
      bookingId,
      message: alert.message,
      timestamp: new Date()
    });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Safety monitoring function
const checkSafetyAlerts = async (bookingId, providerId) => {
  const provider = await User.findById(providerId);
  const timeSinceLastUpdate = Date.now() - provider.lastSeen.getTime();
  
  // Alert if no location update for 5 minutes
  if (timeSinceLastUpdate > 5 * 60 * 1000) {
    const alert = new Alert({
      bookingId,
      type: 'location_timeout',
      message: 'Provider location not updated for 5 minutes'
    });
    await alert.save();

    io.emit('admin_alert', {
      type: 'warning',
      bookingId,
      message: alert.message,
      timestamp: new Date()
    });
  }
};

// Security middleware
const { 
  otpLimiter, 
  loginLimiter, 
  sanitizeInput, 
  fraudDetection, 
  kycVerification, 
  paymentSecurity,
  maskPhone 
} = require('./middleware/security');

// Apply security middleware
app.use(sanitizeInput);
app.use(fraudDetection);

// Import routes
const marketplaceRoutes = require('./routes/marketplace');
const servicesRoutes = require('./routes/services');
const compositeRoutes = require('./routes/composite');

app.use('/api/marketplace', authenticateToken, marketplaceRoutes);
app.use('/api/services', authenticateToken, servicesRoutes);
app.use('/api/composite', authenticateToken, compositeRoutes);

// Guest mode for browsing
app.get('/api/guest/businesses', async (req, res) => {
  try {
    const { category, lat, lng } = req.query;
    let filter = {};
    
    if (category) filter.category = category;
    
    const businesses = await Business.find(filter)
      .select('name category rating reviewCount address images status')
      .limit(20);
    
    res.json(businesses);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// OTP-based authentication with rate limiting
app.post('/api/auth/send-otp', otpLimiter, async (req, res) => {
  try {
    const { phone } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000);
    
    // Store OTP in cache/database (simplified)
    console.log(`OTP for ${phone}: ${otp}`);
    
    res.json({ success: true, message: 'OTP sent successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/auth/verify-otp', async (req, res) => {
  try {
    const { phone, otp, name } = req.body;
    
    // Verify OTP (simplified - in production, check against stored OTP)
    if (otp !== '123456') {
      return res.status(400).json({ error: 'Invalid OTP' });
    }
    
    let user = await User.findOne({ phone });
    
    if (!user) {
      user = new User({ name, phone, role: 'customer' });
      await user.save();
    }
    
    const token = jwt.sign(
      { userId: user._id, role: user.role, name: user.name },
      process.env.JWT_SECRET || 'secret'
    );
    
    res.json({ 
      token, 
      user: { 
        id: user._id, 
        name: user.name, 
        phone: maskPhone(phone), 
        role: user.role 
      } 
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Routes
app.post('/api/auth/register', kycVerification, async (req, res) => {
  try {
    const { name, email, password, phone, role = 'customer', emergencyContacts } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const user = new User({
      name,
      email,
      password: hashedPassword,
      phone,
      role,
      emergencyContacts
    });
    
    await user.save();
    
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET || 'secret'
    );
    
    res.json({ 
      token, 
      user: { 
        id: user._id, 
        name, 
        email, 
        phone: maskPhone(phone), 
        role 
      } 
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/auth/login', loginLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    
    if (!user || !await bcrypt.compare(password, user.password)) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET || 'secret'
    );
    
    res.json({ 
      token, 
      user: { 
        id: user._id, 
        name: user.name, 
        email, 
        phone: maskPhone(user.phone), 
        role: user.role 
      } 
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/bookings', authenticateToken, async (req, res) => {
  try {
    const { serviceType, scheduledAt, location } = req.body;
    
    const booking = new Booking({
      userId: req.user.userId,
      serviceType,
      scheduledAt: new Date(scheduledAt),
      location,
      status: 'pending'
    });
    
    await booking.save();
    
    // Notify available providers
    io.emit('new_booking', {
      bookingId: booking._id,
      serviceType,
      location,
      scheduledAt
    });
    
    res.json(booking);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/bookings/:id/accept', authenticateToken, async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { 
        providerId: req.user.userId,
        status: 'accepted'
      },
      { new: true }
    ).populate('userId');
    
    // Notify user and emergency contacts
    io.to(booking._id.toString()).emit('booking_accepted', {
      providerId: req.user.userId,
      providerName: req.user.name
    });
    
    res.json(booking);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/bookings', authenticateToken, async (req, res) => {
  try {
    let query = {};
    
    if (req.user.role === 'user') {
      query.userId = req.user.userId;
    } else if (req.user.role === 'provider') {
      query.providerId = req.user.userId;
    }
    
    const bookings = await Booking.find(query)
      .populate('userId', 'name phone')
      .populate('providerId', 'name phone')
      .sort({ createdAt: -1 });
    
    res.json(bookings);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/admin/dashboard', authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    
    const totalUsers = await User.countDocuments({ role: 'user' });
    const activeProviders = await User.countDocuments({ role: 'provider', isOnline: true });
    const activeBookings = await Booking.countDocuments({ status: 'active' });
    const unresolvedAlerts = await Alert.countDocuments({ resolved: false });
    
    res.json({
      totalUsers,
      activeProviders,
      activeBookings,
      unresolvedAlerts
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/admin/alerts', authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    
    const alerts = await Alert.find().populate('bookingId').sort({ createdAt: -1 });
    res.json(alerts);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/admin/alerts/:id/resolve', authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    
    const alert = await Alert.findByIdAndUpdate(
      req.params.id,
      { resolved: true },
      { new: true }
    );
    
    res.json(alert);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/', (req, res) => {
  res.json({ 
    message: 'SuperApp API Gateway is running',
    features: [
      'Real-time location tracking',
      'Emergency alert system',
      'Safety monitoring',
      'Multi-role authentication'
    ]
  });
});

server.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
  console.log('Features enabled: Real-time tracking, Emergency alerts, Safety monitoring');
});