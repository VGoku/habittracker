export const SUBSCRIPTION_PLANS = {
  FREE: {
    name: 'Free',
    price: 0,
    features: [
      'Basic habit tracking',
      'Daily streaks',
      'Up to 3 habits',
      'Basic statistics'
    ]
  },
  PREMIUM: {
    name: 'Premium',
    price: 4.99,
    features: [
      'Unlimited habits',
      'Advanced analytics',
      'Habit stacking',
      'Social features',
      'Custom categories',
      'Priority support'
    ]
  },
  PRO: {
    name: 'Pro',
    price: 9.99,
    features: [
      'Everything in Premium',
      'AI-powered insights',
      'Group challenges',
      'Advanced gamification',
      'Custom integrations',
      'Personal habit coach',
      'White-label option'
    ]
  }
};

export const PAYMENT_METHODS = {
  GOOGLE_PLAY: {
    enabled: true,
    productIds: {
      PREMIUM_MONTHLY: 'com.habitflow.premium.monthly',
      PREMIUM_YEARLY: 'com.habitflow.premium.yearly',
      PRO_MONTHLY: 'com.habitflow.pro.monthly',
      PRO_YEARLY: 'com.habitflow.pro.yearly'
    }
  },
  CASHAPP: {
    enabled: true,
    merchantId: 'YOUR_CASHAPP_MERCHANT_ID'
  }
};

export const REWARD_POINTS = {
  HABIT_COMPLETION: 10,
  STREAK_MILESTONE: 50,
  CHALLENGE_COMPLETION: 100,
  BUDDY_REFERRAL: 200,
  GROUP_CREATION: 150
};
