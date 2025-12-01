import { 
  Customer, 
  Transaction, 
  Merchant, 
  StoreHealthCard, 
  Segment, 
  EMIAnalytics, 
  GiftCard, 
  GiftCardPlaybook, 
  Offer, 
  DashboardMetrics 
} from '@/types';

// Mock Merchant Data
export const mockMerchant: Merchant = {
  id: 'merchant_001',
  name: 'TechMart Electronics',
  businessType: 'Electronics Retail',
  location: 'Mumbai, Maharashtra',
  onboardingDate: '2023-01-15',
  totalCustomers: 15420,
  totalRevenue: 12500000,
  averageTicketSize: 3250,
  topCategories: ['Smartphones', 'Laptops', 'Accessories', 'Home Appliances']
};

// Mock Customers Data
export const mockCustomers: Customer[] = [
  {
    id: 'cust_001',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@email.com',
    phone: '+91-9876543210',
    upiVpa: 'rajesh@paytm',
    cardTokens: ['card_token_001', 'card_token_002'],
    pgEmails: ['rajesh.kumar@email.com', 'rajesh.work@company.com'],
    createdAt: '2023-03-15',
    lastTransactionAt: '2024-11-28',
    totalTransactions: 24,
    totalSpent: 125000,
    averageOrderValue: 5208,
    segments: ['high_value', 'frequent_buyer', 'tech_enthusiast'],
    status: 'active'
  },
  {
    id: 'cust_002',
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+91-9876543211',
    upiVpa: 'priya@gpay',
    cardTokens: ['card_token_003'],
    pgEmails: ['priya.sharma@email.com'],
    createdAt: '2023-06-20',
    lastTransactionAt: '2024-11-25',
    totalTransactions: 12,
    totalSpent: 45000,
    averageOrderValue: 3750,
    segments: ['mid_value', 'occasional_buyer'],
    status: 'active'
  },
  {
    id: 'cust_003',
    name: 'Amit Patel',
    email: 'amit.patel@email.com',
    phone: '+91-9876543212',
    upiVpa: 'amit@phonepe',
    cardTokens: ['card_token_004', 'card_token_005'],
    pgEmails: ['amit.patel@email.com'],
    createdAt: '2023-08-10',
    lastTransactionAt: '2024-10-15',
    totalTransactions: 8,
    totalSpent: 85000,
    averageOrderValue: 10625,
    segments: ['high_value', 'emi_user'],
    status: 'dormant'
  },
  {
    id: 'cust_004',
    name: 'Sneha Reddy',
    email: 'sneha.reddy@email.com',
    phone: '+91-9876543213',
    upiVpa: 'sneha@paytm',
    cardTokens: ['card_token_006'],
    pgEmails: ['sneha.reddy@email.com'],
    createdAt: '2024-01-05',
    lastTransactionAt: '2024-11-30',
    totalTransactions: 18,
    totalSpent: 67500,
    averageOrderValue: 3750,
    segments: ['frequent_buyer', 'gift_card_user'],
    status: 'active'
  },
  {
    id: 'cust_005',
    name: 'Vikram Singh',
    email: 'vikram.singh@email.com',
    phone: '+91-9876543214',
    upiVpa: 'vikram@gpay',
    cardTokens: ['card_token_007'],
    pgEmails: ['vikram.singh@email.com'],
    createdAt: '2024-02-12',
    lastTransactionAt: '2024-11-29',
    totalTransactions: 6,
    totalSpent: 28000,
    averageOrderValue: 4667,
    segments: ['new_customer', 'potential_high_value'],
    status: 'active'
  }
];

// Mock Transactions Data
export const mockTransactions: Transaction[] = [
  {
    id: 'txn_001',
    customerId: 'cust_001',
    merchantId: 'merchant_001',
    amount: 45000,
    paymentMethod: 'emi',
    cardToken: 'card_token_001',
    status: 'success',
    timestamp: '2024-11-28T14:30:00Z',
    category: 'Smartphones',
    isEmi: true,
    emiTenure: 12,
    giftCardUsed: false,
    offerApplied: 'offer_001'
  },
  {
    id: 'txn_002',
    customerId: 'cust_002',
    merchantId: 'merchant_001',
    amount: 12500,
    paymentMethod: 'upi',
    upiVpa: 'priya@gpay',
    status: 'success',
    timestamp: '2024-11-25T10:15:00Z',
    category: 'Accessories',
    isEmi: false,
    giftCardUsed: false
  },
  {
    id: 'txn_003',
    customerId: 'cust_004',
    merchantId: 'merchant_001',
    amount: 8500,
    paymentMethod: 'card',
    cardToken: 'card_token_006',
    status: 'success',
    timestamp: '2024-11-30T16:45:00Z',
    category: 'Accessories',
    isEmi: false,
    giftCardUsed: true
  },
  {
    id: 'txn_004',
    customerId: 'cust_005',
    merchantId: 'merchant_001',
    amount: 15000,
    paymentMethod: 'upi',
    upiVpa: 'vikram@gpay',
    status: 'success',
    timestamp: '2024-11-29T12:20:00Z',
    category: 'Home Appliances',
    isEmi: false,
    giftCardUsed: false,
    offerApplied: 'offer_002'
  },
  {
    id: 'txn_005',
    customerId: 'cust_003',
    merchantId: 'merchant_001',
    amount: 75000,
    paymentMethod: 'emi',
    cardToken: 'card_token_004',
    status: 'success',
    timestamp: '2024-10-15T11:30:00Z',
    category: 'Laptops',
    isEmi: true,
    emiTenure: 18,
    giftCardUsed: false
  }
];

// Mock Store Health Cards
export const mockStoreHealthCards: StoreHealthCard[] = [
  {
    id: 'health_001',
    title: 'Daily Revenue',
    value: '₹2,45,000',
    change: 12.5,
    changeType: 'increase',
    period: 'vs yesterday',
    trend: [180000, 195000, 210000, 225000, 245000],
    status: 'good',
    insight: 'Strong performance driven by smartphone sales',
    actionable: false
  },
  {
    id: 'health_002',
    title: 'Transaction Count',
    value: 156,
    change: -8.2,
    changeType: 'decrease',
    period: 'vs yesterday',
    trend: [180, 175, 165, 170, 156],
    status: 'warning',
    insight: 'Transaction volume down but AOV increased',
    actionable: true
  },
  {
    id: 'health_003',
    title: 'Average Order Value',
    value: '₹4,250',
    change: 18.7,
    changeType: 'increase',
    period: 'vs last week',
    trend: [3200, 3400, 3600, 3900, 4250],
    status: 'good',
    insight: 'Higher value purchases trending upward',
    actionable: false
  },
  {
    id: 'health_004',
    title: 'EMI Conversion',
    value: '24%',
    change: 5.3,
    changeType: 'increase',
    period: 'vs last month',
    trend: [18, 19, 21, 22, 24],
    status: 'good',
    insight: 'EMI adoption growing for high-ticket items',
    actionable: false
  },
  {
    id: 'health_005',
    title: 'Customer Retention',
    value: '68%',
    change: -3.1,
    changeType: 'decrease',
    period: 'vs last month',
    trend: [72, 71, 70, 69, 68],
    status: 'warning',
    insight: 'Need to focus on customer engagement',
    actionable: true
  },
  {
    id: 'health_006',
    title: 'Gift Card Usage',
    value: '15%',
    change: 22.8,
    changeType: 'increase',
    period: 'vs last quarter',
    trend: [10, 11, 12, 14, 15],
    status: 'good',
    insight: 'Gift card program showing strong adoption',
    actionable: false
  }
];

// Mock Segments
export const mockSegments: Segment[] = [
  {
    id: 'seg_001',
    name: 'High Value Customers',
    description: 'Customers with total spend > ₹50,000',
    type: 'auto',
    criteria: {
      totalSpent: { min: 50000 }
    },
    customerCount: 2847,
    averageOrderValue: 8750,
    totalRevenue: 4250000,
    createdAt: '2024-01-01',
    lastUpdated: '2024-11-30'
  },
  {
    id: 'seg_002',
    name: 'Frequent Buyers',
    description: 'Customers with 10+ transactions',
    type: 'auto',
    criteria: {
      transactionCount: { min: 10 }
    },
    customerCount: 1256,
    averageOrderValue: 4200,
    totalRevenue: 2100000,
    createdAt: '2024-01-01',
    lastUpdated: '2024-11-30'
  },
  {
    id: 'seg_003',
    name: 'EMI Users',
    description: 'Customers who prefer EMI payments',
    type: 'custom',
    criteria: {
      emiUsage: true
    },
    customerCount: 892,
    averageOrderValue: 12500,
    totalRevenue: 3200000,
    createdAt: '2024-02-15',
    lastUpdated: '2024-11-30'
  },
  {
    id: 'seg_004',
    name: 'Dormant Customers',
    description: 'No transactions in last 60 days',
    type: 'auto',
    criteria: {
      lastTransactionDays: { min: 60 }
    },
    customerCount: 3421,
    averageOrderValue: 2800,
    totalRevenue: 850000,
    createdAt: '2024-01-01',
    lastUpdated: '2024-11-30'
  },
  {
    id: 'seg_005',
    name: 'Gift Card Enthusiasts',
    description: 'Regular gift card users',
    type: 'custom',
    criteria: {
      giftCardUsage: true
    },
    customerCount: 567,
    averageOrderValue: 3500,
    totalRevenue: 980000,
    createdAt: '2024-03-01',
    lastUpdated: '2024-11-30'
  }
];

// Mock EMI Analytics
export const mockEMIAnalytics: EMIAnalytics = {
  totalEmiTransactions: 1247,
  totalEmiValue: 15680000,
  averageEmiAmount: 12580,
  conversionRate: 24.3,
  popularTenures: [
    { tenure: 12, count: 456, percentage: 36.6 },
    { tenure: 6, count: 312, percentage: 25.0 },
    { tenure: 18, count: 289, percentage: 23.2 },
    { tenure: 24, count: 190, percentage: 15.2 }
  ],
  categoryBreakdown: [
    { category: 'Smartphones', count: 487, value: 6250000 },
    { category: 'Laptops', count: 298, value: 4890000 },
    { category: 'Home Appliances', count: 267, value: 2840000 },
    { category: 'Accessories', count: 195, value: 1700000 }
  ],
  monthlyTrend: [
    { month: 'Jul', transactions: 98, value: 1240000 },
    { month: 'Aug', transactions: 112, value: 1420000 },
    { month: 'Sep', transactions: 134, value: 1680000 },
    { month: 'Oct', transactions: 156, value: 1950000 },
    { month: 'Nov', transactions: 178, value: 2240000 }
  ]
};

// Mock Gift Cards
export const mockGiftCards: GiftCard[] = [
  {
    id: 'gc_001',
    customerId: 'cust_004',
    amount: 5000,
    balance: 1500,
    status: 'active',
    activatedAt: '2024-10-15T10:00:00Z',
    expiresAt: '2025-10-15T10:00:00Z',
    lastUsedAt: '2024-11-30T16:45:00Z',
    reloadHistory: [
      {
        id: 'reload_001',
        amount: 2000,
        timestamp: '2024-11-15T14:30:00Z',
        method: 'upi'
      }
    ]
  },
  {
    id: 'gc_002',
    customerId: 'cust_002',
    amount: 10000,
    balance: 10000,
    status: 'active',
    activatedAt: '2024-11-20T15:30:00Z',
    expiresAt: '2025-11-20T15:30:00Z',
    reloadHistory: []
  }
];

// Mock Gift Card Playbooks
export const mockGiftCardPlaybooks: GiftCardPlaybook[] = [
  {
    id: 'playbook_001',
    name: 'New Customer Gift Card Activation',
    type: 'activation',
    trigger: 'First purchase > ₹5,000',
    conditions: ['First-time customer', 'Purchase amount > ₹5,000'],
    actions: ['Send gift card offer', 'Apply 10% bonus on activation'],
    isActive: true,
    performance: {
      triggered: 245,
      successful: 89,
      revenue: 445000
    }
  },
  {
    id: 'playbook_002',
    name: 'Gift Card Reload Reminder',
    type: 'reload',
    trigger: 'Balance < ₹500',
    conditions: ['Gift card balance < ₹500', 'Last transaction < 30 days'],
    actions: ['Send reload reminder', 'Offer reload bonus'],
    isActive: true,
    performance: {
      triggered: 156,
      successful: 67,
      revenue: 234000
    }
  },
  {
    id: 'playbook_003',
    name: 'Expiry Reminder Campaign',
    type: 'reminder',
    trigger: '30 days before expiry',
    conditions: ['Gift card expires in 30 days', 'Balance > ₹100'],
    actions: ['Send expiry reminder', 'Suggest quick purchases'],
    isActive: true,
    performance: {
      triggered: 89,
      successful: 34,
      revenue: 125000
    }
  }
];

// Mock Offers
export const mockOffers: Offer[] = [
  {
    id: 'offer_001',
    name: 'Smartphone Festival',
    description: '15% off on all smartphones',
    type: 'percentage',
    value: 15,
    minAmount: 15000,
    maxDiscount: 5000,
    validFrom: '2024-11-01',
    validTo: '2024-12-31',
    targetSegments: ['high_value', 'tech_enthusiast'],
    usageLimit: 1000,
    usedCount: 234,
    status: 'active',
    performance: {
      impressions: 15420,
      clicks: 2847,
      conversions: 234,
      revenue: 2340000,
      ctr: 18.5,
      conversionRate: 8.2
    }
  },
  {
    id: 'offer_002',
    name: 'First Purchase Bonus',
    description: '₹500 cashback on first purchase',
    type: 'cashback',
    value: 500,
    minAmount: 2000,
    validFrom: '2024-10-01',
    validTo: '2024-12-31',
    targetSegments: ['new_customer'],
    usageLimit: 500,
    usedCount: 123,
    status: 'active',
    performance: {
      impressions: 8750,
      clicks: 1456,
      conversions: 123,
      revenue: 456000,
      ctr: 16.6,
      conversionRate: 8.4
    }
  },
  {
    id: 'offer_003',
    name: 'EMI Festival',
    description: 'No cost EMI on purchases above ₹25,000',
    type: 'emi',
    value: 0,
    minAmount: 25000,
    validFrom: '2024-11-15',
    validTo: '2024-12-15',
    targetSegments: ['high_value', 'emi_user'],
    usageLimit: 200,
    usedCount: 67,
    status: 'active',
    performance: {
      impressions: 5670,
      clicks: 892,
      conversions: 67,
      revenue: 1890000,
      ctr: 15.7,
      conversionRate: 7.5
    }
  }
];

// Mock Dashboard Metrics
export const mockDashboardMetrics: DashboardMetrics = {
  totalRevenue: 12500000,
  totalTransactions: 8947,
  totalCustomers: 15420,
  averageOrderValue: 3967,
  revenueGrowth: 15.8,
  transactionGrowth: 12.3,
  customerGrowth: 8.7,
  aovGrowth: 3.1
};
