'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { mockOffers } from '@/data/mockData'
import { formatCurrency, formatNumber, formatPercentage, formatDate } from '@/lib/utils'
import { 
  Target, 
  Plus, 
  Settings, 
  TrendingUp,
  Eye,
  MousePointer,
  ShoppingCart,
  DollarSign,
  Users,
  Calendar,
  Play,
  Pause,
  Edit,
  BarChart3
} from 'lucide-react'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts'

// Sample data for offer analytics
const offerMetrics = {
  totalOffers: 12,
  activeOffers: 8,
  totalImpressions: 29840,
  totalClicks: 5195,
  totalConversions: 424,
  totalRevenue: 4686000,
  averageCTR: 17.4,
  averageConversionRate: 8.2
}

const performanceData = [
  { name: 'Week 1', impressions: 5200, clicks: 890, conversions: 72 },
  { name: 'Week 2', impressions: 6100, clicks: 1050, conversions: 89 },
  { name: 'Week 3', impressions: 7300, clicks: 1280, conversions: 105 },
  { name: 'Week 4', impressions: 8240, clicks: 1420, conversions: 118 },
  { name: 'Week 5', impressions: 9000, clicks: 1555, conversions: 140 }
]

const offerTypeData = [
  { name: 'Percentage', value: 45, revenue: 2100000 },
  { name: 'Cashback', value: 30, revenue: 1400000 },
  { name: 'EMI', value: 15, revenue: 890000 },
  { name: 'Flat', value: 10, revenue: 296000 }
]

const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444']

export default function OffersPage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Personalized Offer Engine</h1>
            <p className="text-gray-600 mt-2">
              AI-driven offer recommendations and performance analytics
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline">
              <Settings className="mr-2 h-4 w-4" />
              Offer Settings
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Offer
            </Button>
          </div>
        </div>

        {/* Offer Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Impressions
              </CardTitle>
              <Eye className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {formatNumber(offerMetrics.totalImpressions)}
              </div>
              <div className="flex items-center space-x-1 text-xs">
                <TrendingUp className="h-3 w-3 text-green-600" />
                <span className="text-green-600">+18.5%</span>
                <span className="text-gray-500">vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Clicks
              </CardTitle>
              <MousePointer className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {formatNumber(offerMetrics.totalClicks)}
              </div>
              <div className="flex items-center space-x-1 text-xs">
                <TrendingUp className="h-3 w-3 text-green-600" />
                <span className="text-green-600">+22.3%</span>
                <span className="text-gray-500">vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Conversions
              </CardTitle>
              <ShoppingCart className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {formatNumber(offerMetrics.totalConversions)}
              </div>
              <div className="flex items-center space-x-1 text-xs">
                <TrendingUp className="h-3 w-3 text-green-600" />
                <span className="text-green-600">+15.7%</span>
                <span className="text-gray-500">vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Revenue Generated
              </CardTitle>
              <DollarSign className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(offerMetrics.totalRevenue)}
              </div>
              <div className="flex items-center space-x-1 text-xs">
                <TrendingUp className="h-3 w-3 text-green-600" />
                <span className="text-green-600">+28.9%</span>
                <span className="text-gray-500">vs last month</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Performance Trend */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="mr-2 h-5 w-5" />
                Weekly Performance Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Line yAxisId="left" type="monotone" dataKey="impressions" stroke="#2563eb" strokeWidth={2} name="Impressions" />
                    <Line yAxisId="left" type="monotone" dataKey="clicks" stroke="#10b981" strokeWidth={2} name="Clicks" />
                    <Line yAxisId="right" type="monotone" dataKey="conversions" stroke="#f59e0b" strokeWidth={2} name="Conversions" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Offer Type Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="mr-2 h-5 w-5" />
                Offer Type Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                  <PieChart>
                    <Pie
                      data={offerTypeData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name} (${value}%)`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {offerTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => [`${value}%`, 'Share']} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Active Offers */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Active Offers</h2>
            <div className="flex items-center space-x-2">
              <Badge variant="success">{offerMetrics.activeOffers} Active</Badge>
              <Badge variant="secondary">{offerMetrics.totalOffers - offerMetrics.activeOffers} Inactive</Badge>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            {mockOffers.map((offer) => (
              <Card key={offer.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-lg ${
                        offer.type === 'percentage' ? 'bg-blue-100' :
                        offer.type === 'cashback' ? 'bg-green-100' :
                        offer.type === 'emi' ? 'bg-purple-100' : 'bg-orange-100'
                      }`}>
                        <Target className={`h-5 w-5 ${
                          offer.type === 'percentage' ? 'text-blue-600' :
                          offer.type === 'cashback' ? 'text-green-600' :
                          offer.type === 'emi' ? 'text-purple-600' : 'text-orange-600'
                        }`} />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{offer.name}</CardTitle>
                        <p className="text-sm text-gray-500 mt-1">{offer.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={offer.status === 'active' ? 'success' : 'secondary'}>
                        {offer.status === 'active' ? (
                          <>
                            <Play className="mr-1 h-3 w-3" />
                            Active
                          </>
                        ) : (
                          <>
                            <Pause className="mr-1 h-3 w-3" />
                            Inactive
                          </>
                        )}
                      </Badge>
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  {/* Offer Details */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Value</p>
                      <p className="text-sm font-medium">
                        {offer.type === 'percentage' ? `${offer.value}%` :
                         offer.type === 'cashback' ? formatCurrency(offer.value) :
                         offer.type === 'emi' ? 'No Cost EMI' : formatCurrency(offer.value)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Min Amount</p>
                      <p className="text-sm font-medium">
                        {offer.minAmount ? formatCurrency(offer.minAmount) : 'None'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Usage</p>
                      <p className="text-sm font-medium">
                        {formatNumber(offer.usedCount)} / {formatNumber(offer.usageLimit)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Valid Until</p>
                      <p className="text-sm font-medium">{formatDate(offer.validTo)}</p>
                    </div>
                  </div>

                  {/* Target Segments */}
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Target Segments</p>
                    <div className="flex flex-wrap gap-1">
                      {offer.targetSegments.map((segment) => (
                        <Badge key={segment} variant="outline" className="text-xs">
                          {segment.replace('_', ' ').toUpperCase()}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 pt-4 border-t border-gray-200">
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">
                        {formatNumber(offer.performance.impressions)}
                      </div>
                      <p className="text-xs text-gray-600">Impressions</p>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">
                        {formatNumber(offer.performance.clicks)}
                      </div>
                      <p className="text-xs text-gray-600">Clicks</p>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">
                        {formatNumber(offer.performance.conversions)}
                      </div>
                      <p className="text-xs text-gray-600">Conversions</p>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">
                        {formatPercentage(offer.performance.ctr)}
                      </div>
                      <p className="text-xs text-gray-600">CTR</p>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">
                        {formatCurrency(offer.performance.revenue)}
                      </div>
                      <p className="text-xs text-gray-600">Revenue</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <span className="text-sm font-medium text-gray-700">Conversion Rate:</span>
                        <Badge variant="success">
                          {formatPercentage(offer.performance.conversionRate)}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="text-sm font-medium text-gray-700">ROI:</span>
                        <Badge variant="success">
                          {formatPercentage((offer.performance.revenue / (offer.performance.impressions * 0.1)) * 100)}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        View Analytics
                      </Button>
                      <Button size="sm">
                        Duplicate Offer
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* AI Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Target className="mr-2 h-5 w-5" />
              AI-Powered Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-start space-x-3">
                  <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-900">Optimize High-Value Segments</h4>
                    <p className="text-sm text-blue-700 mt-1">
                      Create targeted offers for high-value customers with 15-20% discounts on premium products.
                    </p>
                    <Button size="sm" className="mt-2">Create Offer</Button>
                  </div>
                </div>
              </div>
              
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="flex items-start space-x-3">
                  <Users className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-green-900">Re-engage Dormant Customers</h4>
                    <p className="text-sm text-green-700 mt-1">
                      Launch comeback offers with attractive cashback for customers inactive for 60+ days.
                    </p>
                    <Button size="sm" className="mt-2">Create Campaign</Button>
                  </div>
                </div>
              </div>
              
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="flex items-start space-x-3">
                  <Calendar className="h-5 w-5 text-purple-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-purple-900">Seasonal Promotions</h4>
                    <p className="text-sm text-purple-700 mt-1">
                      Prepare festive season offers with EMI options for electronics and home appliances.
                    </p>
                    <Button size="sm" className="mt-2">Plan Campaign</Button>
                  </div>
                </div>
              </div>
              
              <div className="p-4 bg-orange-50 rounded-lg">
                <div className="flex items-start space-x-3">
                  <Target className="h-5 w-5 text-orange-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-orange-900">Cross-sell Opportunities</h4>
                    <p className="text-sm text-orange-700 mt-1">
                      Bundle offers for customers who bought smartphones to promote accessories and cases.
                    </p>
                    <Button size="sm" className="mt-2">Create Bundle</Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
