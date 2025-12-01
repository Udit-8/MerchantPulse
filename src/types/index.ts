// Core Types for MerchantPulse

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  upiVpa?: string;
  cardTokens: string[];
  pgEmails: string[];
  createdAt: string;
  lastTransactionAt: string;
  totalTransactions: number;
  totalSpent: number;
  averageOrderValue: number;
  segments: string[];
  status: 'active' | 'inactive' | 'dormant';
}

export interface Transaction {
  id: string;
  customerId: string;
  merchantId: string;
  amount: number;
  paymentMethod: 'card' | 'upi' | 'netbanking' | 'wallet' | 'emi';
  cardToken?: string;
  upiVpa?: string;
  pgEmail?: string;
  status: 'success' | 'failed' | 'pending';
  timestamp: string;
  category: string;
  isEmi: boolean;
  emiTenure?: number;
  giftCardUsed?: boolean;
  offerApplied?: string;
}

export interface Merchant {
  id: string;
  name: string;
  businessType: string;
  location: string;
  onboardingDate: string;
  totalCustomers: number;
  totalRevenue: number;
  averageTicketSize: number;
  topCategories: string[];
}

export interface StoreHealthCard {
  id: string;
  title: string;
  value: string | number;
  change: number;
  changeType: 'increase' | 'decrease' | 'neutral';
  period: string;
  trend: number[];
  status: 'good' | 'warning' | 'critical';
  insight: string;
  actionable: boolean;
}

export interface Segment {
  id: string;
  name: string;
  description: string;
  type: 'auto' | 'custom';
  criteria: SegmentCriteria;
  customerCount: number;
  averageOrderValue: number;
  totalRevenue: number;
  createdAt: string;
  lastUpdated: string;
}

export interface SegmentCriteria {
  transactionCount?: { min?: number; max?: number };
  totalSpent?: { min?: number; max?: number };
  lastTransactionDays?: { min?: number; max?: number };
  paymentMethods?: string[];
  categories?: string[];
  emiUsage?: boolean;
  giftCardUsage?: boolean;
}

export interface EMIAnalytics {
  totalEmiTransactions: number;
  totalEmiValue: number;
  averageEmiAmount: number;
  conversionRate: number;
  popularTenures: { tenure: number; count: number; percentage: number }[];
  categoryBreakdown: { category: string; count: number; value: number }[];
  monthlyTrend: { month: string; transactions: number; value: number }[];
}

export interface GiftCard {
  id: string;
  customerId: string;
  amount: number;
  balance: number;
  status: 'active' | 'redeemed' | 'expired';
  activatedAt: string;
  expiresAt: string;
  lastUsedAt?: string;
  reloadHistory: GiftCardReload[];
}

export interface GiftCardReload {
  id: string;
  amount: number;
  timestamp: string;
  method: 'card' | 'upi' | 'netbanking';
}

export interface GiftCardPlaybook {
  id: string;
  name: string;
  type: 'activation' | 'reload' | 'reminder';
  trigger: string;
  conditions: string[];
  actions: string[];
  isActive: boolean;
  performance: {
    triggered: number;
    successful: number;
    revenue: number;
  };
}

export interface Offer {
  id: string;
  name: string;
  description: string;
  type: 'percentage' | 'flat' | 'cashback' | 'emi';
  value: number;
  minAmount?: number;
  maxDiscount?: number;
  validFrom: string;
  validTo: string;
  targetSegments: string[];
  usageLimit: number;
  usedCount: number;
  status: 'active' | 'inactive' | 'expired';
  performance: {
    impressions: number;
    clicks: number;
    conversions: number;
    revenue: number;
    ctr: number;
    conversionRate: number;
  };
}

export interface DashboardMetrics {
  totalRevenue: number;
  totalTransactions: number;
  totalCustomers: number;
  averageOrderValue: number;
  revenueGrowth: number;
  transactionGrowth: number;
  customerGrowth: number;
  aovGrowth: number;
}
