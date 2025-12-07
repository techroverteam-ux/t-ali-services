const express = require('express');
const axios = require('axios');
const router = express.Router();

const SERVICES = {
  food: 'http://localhost:3007',
  delivery: 'http://localhost:3006',
  payment: 'http://localhost:3004',
  notification: 'http://localhost:3005'
};

// Complete food order workflow
router.post('/food-order', async (req, res) => {
  try {
    const { restaurantId, items, address, paymentMethod } = req.body;
    const userId = req.user.userId;
    
    // 1. Create food order
    const foodOrder = await axios.post(`${SERVICES.food}/order`, {
      restaurantId, items, address
    });
    
    // 2. Process payment
    const payment = await axios.post(`${SERVICES.payment}/process`, {
      amount: foodOrder.data.totalAmount,
      method: paymentMethod,
      orderId: foodOrder.data.orderId
    });
    
    // 3. Assign delivery partner
    const delivery = await axios.post(`${SERVICES.delivery}/assign`, {
      orderId: foodOrder.data.orderId,
      pickupAddress: foodOrder.data.restaurantAddress,
      deliveryAddress: address
    });
    
    // 4. Send confirmation notification
    await axios.post(`${SERVICES.notification}/send`, {
      userId,
      orderId: foodOrder.data.orderId,
      type: 'order_confirmed',
      message: `Order confirmed! Delivery in ${delivery.data.estimatedTime}`
    });
    
    res.json({
      success: true,
      orderId: foodOrder.data.orderId,
      paymentId: payment.data.transactionId,
      deliveryId: delivery.data.deliveryId,
      estimatedTime: delivery.data.estimatedTime
    });
    
  } catch (error) {
    res.status(500).json({ error: 'Order processing failed', details: error.message });
  }
});

// Complete home service booking
router.post('/home-service', async (req, res) => {
  try {
    const { serviceId, address, scheduledTime, paymentMethod } = req.body;
    const userId = req.user.userId;
    
    // 1. Book home service
    const booking = await axios.post('http://localhost:3002/book', {
      serviceId, address, time: scheduledTime
    });
    
    // 2. Process advance payment (if required)
    if (paymentMethod !== 'cod') {
      await axios.post(`${SERVICES.payment}/process`, {
        amount: booking.data.advanceAmount || 100,
        method: paymentMethod,
        orderId: booking.data.bookingId
      });
    }
    
    // 3. Send confirmation
    await axios.post(`${SERVICES.notification}/send`, {
      userId,
      orderId: booking.data.bookingId,
      type: 'service_confirmed',
      message: `Service booked for ${scheduledTime}`
    });
    
    res.json({
      success: true,
      bookingId: booking.data.bookingId,
      providerName: booking.data.providerName,
      scheduledTime
    });
    
  } catch (error) {
    res.status(500).json({ error: 'Booking failed', details: error.message });
  }
});

// Multi-service combo (Food + Entertainment)
router.post('/dinner-movie', async (req, res) => {
  try {
    const { restaurantId, movieId, items, seats, paymentMethod } = req.body;
    const userId = req.user.userId;
    
    // 1. Book restaurant
    const foodOrder = await axios.post(`${SERVICES.food}/order`, {
      restaurantId, items, dineIn: true
    });
    
    // 2. Book movie tickets
    const movieBooking = await axios.post('http://localhost:3013/book', {
      eventId: movieId, tickets: seats
    });
    
    // 3. Process combined payment
    const totalAmount = foodOrder.data.totalAmount + movieBooking.data.totalAmount;
    const payment = await axios.post(`${SERVICES.payment}/process`, {
      amount: totalAmount,
      method: paymentMethod,
      orderId: `combo_${Date.now()}`
    });
    
    // 4. Send combo confirmation
    await axios.post(`${SERVICES.notification}/send`, {
      userId,
      type: 'combo_confirmed',
      message: `Dinner + Movie booked! Total: ₹${totalAmount}`
    });
    
    res.json({
      success: true,
      comboId: `combo_${Date.now()}`,
      restaurant: foodOrder.data,
      movie: movieBooking.data,
      totalAmount,
      paymentId: payment.data.transactionId
    });
    
  } catch (error) {
    res.status(500).json({ error: 'Combo booking failed', details: error.message });
  }
});

module.exports = router;