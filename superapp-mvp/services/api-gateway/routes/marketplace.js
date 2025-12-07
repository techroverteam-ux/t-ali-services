const express = require('express');
const router = express.Router();

// Business registration
router.post('/business/register', async (req, res) => {
  try {
    const { name, category, subcategory, phone, address, services, products, documents } = req.body;
    
    const business = new Business({
      name,
      category,
      subcategory,
      ownerId: req.user.userId,
      phone,
      address,
      services: services || [],
      products: products || [],
      documents,
      status: 'open',
      isVerified: false
    });
    
    await business.save();
    res.json({ success: true, businessId: business._id });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Search businesses
router.get('/search', async (req, res) => {
  try {
    const { query, category, lat, lng, radius = 5 } = req.query;
    
    let searchFilter = {};
    
    if (category) {
      searchFilter.category = category;
    }
    
    if (query) {
      searchFilter.$or = [
        { name: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
        { 'services.name': { $regex: query, $options: 'i' } }
      ];
    }
    
    // Location-based search
    if (lat && lng) {
      searchFilter['address.coordinates'] = {
        $near: {
          $geometry: { type: 'Point', coordinates: [lng, lat] },
          $maxDistance: radius * 1000 // Convert km to meters
        }
      };
    }
    
    const businesses = await Business.find(searchFilter)
      .select('name category rating reviewCount address images status')
      .limit(20);
    
    res.json(businesses);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get business details
router.get('/business/:id', async (req, res) => {
  try {
    const business = await Business.findById(req.params.id);
    if (!business) {
      return res.status(404).json({ error: 'Business not found' });
    }
    
    const reviews = await Review.find({ businessId: req.params.id })
      .populate('userId', 'name')
      .sort({ createdAt: -1 })
      .limit(10);
    
    res.json({ business, reviews });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Create order
router.post('/order', async (req, res) => {
  try {
    const { businessId, items, deliveryAddress, paymentMethod, scheduledAt, notes } = req.body;
    
    const business = await Business.findById(businessId);
    if (!business) {
      return res.status(404).json({ error: 'Business not found' });
    }
    
    // Calculate total amount
    let totalAmount = 0;
    for (const item of items) {
      if (item.type === 'service') {
        const service = business.services.find(s => s.id === item.id);
        totalAmount += service.price * item.quantity;
      } else {
        const product = business.products.find(p => p.id === item.id);
        totalAmount += product.price * item.quantity;
      }
    }
    
    const order = new Order({
      userId: req.user.userId,
      businessId,
      type: items[0].type,
      items,
      totalAmount,
      paymentMethod,
      deliveryAddress,
      scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
      notes,
      status: 'pending',
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid'
    });
    
    await order.save();
    
    // Notify business owner
    io.emit(`business_${businessId}`, {
      type: 'new_order',
      orderId: order._id,
      customerName: req.user.name
    });
    
    res.json({ success: true, orderId: order._id, totalAmount });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get user orders
router.get('/orders', async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.userId })
      .populate('businessId', 'name address images')
      .sort({ createdAt: -1 });
    
    res.json(orders);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update order status (business owner)
router.put('/order/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    // Verify business ownership
    const business = await Business.findOne({ 
      _id: order.businessId, 
      ownerId: req.user.userId 
    });
    
    if (!business) {
      return res.status(403).json({ error: 'Unauthorized' });
    }
    
    order.status = status;
    order.tracking.push({
      status,
      message: `Order ${status}`,
      timestamp: new Date()
    });
    
    await order.save();
    
    // Notify customer
    io.emit(`user_${order.userId}`, {
      type: 'order_update',
      orderId: order._id,
      status
    });
    
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Add review
router.post('/review', async (req, res) => {
  try {
    const { businessId, orderId, rating, comment, images } = req.body;
    
    const review = new Review({
      userId: req.user.userId,
      businessId,
      orderId,
      rating,
      comment,
      images: images || [],
      isVerified: !!orderId
    });
    
    await review.save();
    
    // Update business rating
    const reviews = await Review.find({ businessId });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    
    await Business.findByIdAndUpdate(businessId, {
      rating: Math.round(avgRating * 10) / 10,
      reviewCount: reviews.length
    });
    
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get categories
router.get('/categories', (req, res) => {
  const { CATEGORIES, CATEGORY_LABELS, CATEGORY_ICONS, SUBCATEGORIES } = require('../../../shared/constants/serviceTypes');
  
  const categories = Object.keys(CATEGORIES).map(key => ({
    id: CATEGORIES[key],
    name: CATEGORY_LABELS[CATEGORIES[key]],
    icon: CATEGORY_ICONS[CATEGORIES[key]],
    subcategories: SUBCATEGORIES[CATEGORIES[key]] || []
  }));
  
  res.json(categories);
});

module.exports = router;