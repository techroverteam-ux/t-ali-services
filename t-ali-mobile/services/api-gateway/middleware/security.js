const crypto = require('crypto');
const rateLimit = require('express-rate-limit');

// Rate limiting
const createRateLimit = (windowMs, max, message) => rateLimit({
  windowMs,
  max,
  message: { error: message },
  standardHeaders: true,
  legacyHeaders: false
});

// OTP rate limiting
const otpLimiter = createRateLimit(15 * 60 * 1000, 5, 'Too many OTP requests');

// Login rate limiting
const loginLimiter = createRateLimit(15 * 60 * 1000, 10, 'Too many login attempts');

// Phone number masking
const maskPhone = (phone) => {
  if (!phone || phone.length < 10) return phone;
  return phone.slice(0, 2) + '*'.repeat(6) + phone.slice(-2);
};

// Input sanitization
const sanitizeInput = (req, res, next) => {
  const sanitize = (obj) => {
    for (let key in obj) {
      if (typeof obj[key] === 'string') {
        obj[key] = obj[key].replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
        obj[key] = obj[key].replace(/[<>]/g, '');
      } else if (typeof obj[key] === 'object' && obj[key] !== null) {
        sanitize(obj[key]);
      }
    }
  };
  
  if (req.body) sanitize(req.body);
  if (req.query) sanitize(req.query);
  next();
};

// Fraud detection
const fraudDetection = async (req, res, next) => {
  const clientIP = req.ip;
  const userAgent = req.get('User-Agent');
  
  // Check for suspicious patterns
  const suspiciousPatterns = [
    /bot|crawler|spider/i,
    /curl|wget|postman/i
  ];
  
  if (suspiciousPatterns.some(pattern => pattern.test(userAgent))) {
    console.log(`Suspicious request from ${clientIP}: ${userAgent}`);
  }
  
  next();
};

// KYC verification middleware
const kycVerification = (req, res, next) => {
  const { documents } = req.body;
  
  if (req.body.role === 'business_owner' && !documents) {
    return res.status(400).json({ 
      error: 'KYC documents required for business registration',
      required: ['aadhaar', 'gst', 'license']
    });
  }
  
  next();
};

// Payment security
const paymentSecurity = (req, res, next) => {
  const { amount, method } = req.body;
  
  // Validate amount
  if (!amount || amount <= 0 || amount > 100000) {
    return res.status(400).json({ error: 'Invalid payment amount' });
  }
  
  // Validate payment method
  const validMethods = ['upi', 'card', 'wallet', 'cod'];
  if (!validMethods.includes(method)) {
    return res.status(400).json({ error: 'Invalid payment method' });
  }
  
  next();
};

// Encryption utilities
const encrypt = (text) => {
  const algorithm = 'aes-256-cbc';
  const key = crypto.scryptSync(process.env.ENCRYPTION_KEY || 'secret', 'salt', 32);
  const iv = crypto.randomBytes(16);
  
  const cipher = crypto.createCipher(algorithm, key);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  return iv.toString('hex') + ':' + encrypted;
};

const decrypt = (encryptedText) => {
  const algorithm = 'aes-256-cbc';
  const key = crypto.scryptSync(process.env.ENCRYPTION_KEY || 'secret', 'salt', 32);
  
  const textParts = encryptedText.split(':');
  const iv = Buffer.from(textParts.shift(), 'hex');
  const encrypted = textParts.join(':');
  
  const decipher = crypto.createDecipher(algorithm, key);
  let decrypted = decipher.update(encrypted, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  
  return decrypted;
};

module.exports = {
  otpLimiter,
  loginLimiter,
  maskPhone,
  sanitizeInput,
  fraudDetection,
  kycVerification,
  paymentSecurity,
  encrypt,
  decrypt
};