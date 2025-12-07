const express = require('express');
const app = express();
const PORT = process.env.PORT || 3005;

app.use(express.json());

// Smart notification grouping
const notificationGroups = new Map();
const GROUPING_WINDOW = 30000; // 30 seconds

const groupNotifications = (userId, orderId, type, message) => {
  const key = `${userId}_${orderId}`;
  
  if (!notificationGroups.has(key)) {
    notificationGroups.set(key, {
      userId,
      orderId,
      updates: [],
      timer: null
    });
  }
  
  const group = notificationGroups.get(key);
  group.updates.push({ type, message, timestamp: new Date() });
  
  if (group.timer) clearTimeout(group.timer);
  
  group.timer = setTimeout(() => {
    sendGroupedNotification(group);
    notificationGroups.delete(key);
  }, GROUPING_WINDOW);
};

const sendGroupedNotification = (group) => {
  const { userId, orderId, updates } = group;
  
  if (updates.length === 1) {
    console.log(`📱 ${userId}: ${updates[0].message}`);
  } else {
    const summary = `Order #${orderId}: ${updates.length} updates - ${updates[updates.length - 1].message}`;
    console.log(`📱 ${userId}: ${summary}`);
  }
};

app.post('/send', (req, res) => {
  const { userId, message, type, orderId } = req.body;
  
  if (orderId && ['order_confirmed', 'order_preparing', 'order_shipped', 'order_delivered'].includes(type)) {
    groupNotifications(userId, orderId, type, message);
  } else {
    console.log(`📱 ${userId}: ${message}`);
  }
  
  res.json({ success: true, notificationId: Date.now() });
});

app.post('/sms', (req, res) => {
  const { phone, message } = req.body;
  console.log(`📱 SMS to ${phone}: ${message}`);
  res.json({ success: true, messageId: Date.now() });
});

app.listen(PORT, () => console.log(`Smart Notification service running on port ${PORT}`));