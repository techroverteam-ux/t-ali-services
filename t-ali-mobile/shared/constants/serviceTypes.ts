export const CATEGORIES = {
  HOME_SERVICES: 'home_services',
  FOOD_DINING: 'food_dining',
  SHOPPING_RETAIL: 'shopping_retail',
  AUTOMOTIVE: 'automotive',
  HEALTH_MEDICINE: 'health_medicine',
  PROFESSIONAL_SERVICES: 'professional_services',
  BEAUTY_PERSONAL_CARE: 'beauty_personal_care',
  TRAVEL_HOSPITALITY: 'travel_hospitality',
  ENTERTAINMENT_RECREATION: 'entertainment_recreation',
  EDUCATION_TRAINING: 'education_training',
  REAL_ESTATE: 'real_estate',
  FINANCE_LEGAL: 'finance_legal',
  ARTS_CULTURE: 'arts_culture',
  TECHNOLOGY_ELECTRONICS: 'technology_electronics',
  COMMUNITY_GOVERNMENT: 'community_government',
  RELIGION_SPIRITUALITY: 'religion_spirituality',
  AGRICULTURE_ENVIRONMENT: 'agriculture_environment',
  INDUSTRIAL_CONSTRUCTION: 'industrial_construction',
  TRANSPORT_LOGISTICS: 'transport_logistics'
} as const;

export const SUBCATEGORIES = {
  [CATEGORIES.HOME_SERVICES]: [
    'plumbers', 'electricians', 'hvac_services', 'cleaning_services', 'pest_control',
    'landscaping', 'movers', 'painters', 'carpenters', 'roofing', 'appliance_repair',
    'locksmiths', 'security_installation', 'pool_services', 'waste_management'
  ],
  [CATEGORIES.FOOD_DINING]: [
    'restaurants', 'cafes', 'bars', 'fast_food', 'bakeries', 'food_trucks',
    'catering', 'grocery_stores', 'butchers', 'liquor_stores', 'farmers_markets', 'dessert_shops'
  ],
  [CATEGORIES.SHOPPING_RETAIL]: [
    'clothing_stores', 'department_stores', 'jewelry_stores', 'bookstores', 'gift_shops',
    'electronics_stores', 'furniture_stores', 'sporting_goods', 'toy_stores', 'pet_stores',
    'hardware_stores', 'florists', 'shopping_malls', 'outlet_stores', 'thrift_stores'
  ],
  [CATEGORIES.AUTOMOTIVE]: [
    'car_dealers', 'auto_repair', 'car_wash', 'tire_shops', 'auto_parts',
    'towing_services', 'gas_stations', 'vehicle_inspection', 'auto_body', 'car_rental'
  ],
  [CATEGORIES.HEALTH_MEDICINE]: [
    'hospitals', 'doctors', 'dentists', 'urgent_care', 'pharmacies', 'optometrists',
    'mental_health', 'physical_therapy', 'chiropractors', 'veterinarians',
    'alternative_medicine', 'medical_clinics', 'nursing_homes', 'fitness_centers', 'yoga_studios'
  ]
} as const;

export const CATEGORY_LABELS = {
  [CATEGORIES.HOME_SERVICES]: 'Home Services',
  [CATEGORIES.FOOD_DINING]: 'Food & Dining',
  [CATEGORIES.SHOPPING_RETAIL]: 'Shopping & Retail',
  [CATEGORIES.AUTOMOTIVE]: 'Automotive',
  [CATEGORIES.HEALTH_MEDICINE]: 'Health & Medicine',
  [CATEGORIES.PROFESSIONAL_SERVICES]: 'Professional Services',
  [CATEGORIES.BEAUTY_PERSONAL_CARE]: 'Beauty & Personal Care',
  [CATEGORIES.TRAVEL_HOSPITALITY]: 'Travel & Hospitality',
  [CATEGORIES.ENTERTAINMENT_RECREATION]: 'Entertainment & Recreation',
  [CATEGORIES.EDUCATION_TRAINING]: 'Education & Training',
  [CATEGORIES.REAL_ESTATE]: 'Real Estate',
  [CATEGORIES.FINANCE_LEGAL]: 'Finance & Legal',
  [CATEGORIES.ARTS_CULTURE]: 'Arts & Culture',
  [CATEGORIES.TECHNOLOGY_ELECTRONICS]: 'Technology & Electronics',
  [CATEGORIES.COMMUNITY_GOVERNMENT]: 'Community & Government',
  [CATEGORIES.RELIGION_SPIRITUALITY]: 'Religion & Spirituality',
  [CATEGORIES.AGRICULTURE_ENVIRONMENT]: 'Agriculture & Environment',
  [CATEGORIES.INDUSTRIAL_CONSTRUCTION]: 'Industrial & Construction',
  [CATEGORIES.TRANSPORT_LOGISTICS]: 'Transport & Logistics'
};

export const CATEGORY_ICONS = {
  [CATEGORIES.HOME_SERVICES]: 'home',
  [CATEGORIES.FOOD_DINING]: 'restaurant',
  [CATEGORIES.SHOPPING_RETAIL]: 'storefront',
  [CATEGORIES.AUTOMOTIVE]: 'car',
  [CATEGORIES.HEALTH_MEDICINE]: 'medical',
  [CATEGORIES.PROFESSIONAL_SERVICES]: 'briefcase',
  [CATEGORIES.BEAUTY_PERSONAL_CARE]: 'cut',
  [CATEGORIES.TRAVEL_HOSPITALITY]: 'airplane',
  [CATEGORIES.ENTERTAINMENT_RECREATION]: 'game-controller',
  [CATEGORIES.EDUCATION_TRAINING]: 'school',
  [CATEGORIES.REAL_ESTATE]: 'business',
  [CATEGORIES.FINANCE_LEGAL]: 'card',
  [CATEGORIES.ARTS_CULTURE]: 'color-palette',
  [CATEGORIES.TECHNOLOGY_ELECTRONICS]: 'phone-portrait',
  [CATEGORIES.COMMUNITY_GOVERNMENT]: 'library',
  [CATEGORIES.RELIGION_SPIRITUALITY]: 'flower',
  [CATEGORIES.AGRICULTURE_ENVIRONMENT]: 'leaf',
  [CATEGORIES.INDUSTRIAL_CONSTRUCTION]: 'construct',
  [CATEGORIES.TRANSPORT_LOGISTICS]: 'bus'
};

export type CategoryType = typeof CATEGORIES[keyof typeof CATEGORIES];

export const BUSINESS_STATUS = {
  OPEN: 'open',
  CLOSED: 'closed',
  BUSY: 'busy',
  TEMPORARILY_CLOSED: 'temporarily_closed'
} as const;

export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  OUT_FOR_DELIVERY: 'out_for_delivery',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
} as const;

export const PAYMENT_METHODS = {
  UPI: 'upi',
  CARD: 'card',
  WALLET: 'wallet',
  COD: 'cod'
} as const;