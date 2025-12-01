'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { mockEMIAnalytics } from '@/data/mockData'
import { formatCurrency, formatNumber, formatPercentage } from '@/lib/utils'
import { 
  CreditCard, 
  TrendingUp, 
  Calendar, 
  Target, 
  BarChart3,
  PieChart,
  Download,
  Settings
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
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Legend
} from 'recharts'

const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']

export default function EMIPage() {
  const emiData = mockEMIAnalytics

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">EMI Intelligence Dashboard</h1>
            <p className="text-gray-600 mt-2">
              Comprehensive EMI analytics and optimization insights
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline">
              <Settings className="mr-2 h-4 w-4" />
              EMI Settings
            </Button>
            <Button>
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Key EMI Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total EMI Transactions
              </CardTitle>
              <CreditCard className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {formatNumber(emiData.totalEmiTransactions)}
              </div>
              <div className="flex items-center space-x-1 text-xs">
                <TrendingUp className="h-3 w-3 text-green-600" />
                <span className="text-green-600">+12.5%</span>
                <span className="text-gray-500">vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total EMI Value
              </CardTitle>
              <BarChart3 className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(emiData.totalEmiValue)}
              </div>
              <div className="flex items-center space-x-1 text-xs">
                <TrendingUp className="h-3 w-3 text-green-600" />
                <span className="text-green-600">+18.3%</span>
                <span className="text-gray-500">vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Average EMI Amount
              </CardTitle>
              <Target className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(emiData.averageEmiAmount)}
              </div>
              <div className="flex items-center space-x-1 text-xs">
                <TrendingUp className="h-3 w-3 text-green-600" />
                <span className="text-green-600">+5.2%</span>
                <span className="text-gray-500">vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                EMI Conversion Rate
              </CardTitle>
              <PieChart className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {formatPercentage(emiData.conversionRate)}
              </div>
              <div className="flex items-center space-x-1 text-xs">
                <TrendingUp className="h-3 w-3 text-green-600" />
                <span className="text-green-600">+2.1%</span>
                <span className="text-gray-500">vs last month</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* EMI Tenure Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="mr-2 h-5 w-5" />
                EMI Tenure Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                  <RechartsPieChart>
                    <Pie
                      data={emiData.popularTenures}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ payload }) => `${payload.tenure}M (${payload.percentage}%)`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                      nameKey="tenure"
                    >
                      {emiData.popularTenures.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => [formatNumber(value), 'Transactions']} />
                    <Legend />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </div>
              
              {/* Tenure Stats */}
              <div className="mt-4 space-y-2">
                {emiData.popularTenures.map((tenure, index) => (
                  <div key={tenure.tenure} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span className="text-sm font-medium">{tenure.tenure} Months</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold">{formatNumber(tenure.count)}</div>
                      <div className="text-xs text-gray-500">{formatPercentage(tenure.percentage)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Monthly EMI Trend */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="mr-2 h-5 w-5" />
                Monthly EMI Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                  <LineChart data={emiData.monthlyTrend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" tickFormatter={(value) => formatNumber(value)} />
                    <YAxis yAxisId="right" orientation="right" tickFormatter={(value) => `₹${value / 1000}K`} />
                    <Tooltip 
                      formatter={(value: number, name: string) => [
                        name === 'transactions' ? formatNumber(value) : formatCurrency(value),
                        name === 'transactions' ? 'Transactions' : 'Value'
                      ]}
                    />
                    <Bar yAxisId="left" dataKey="transactions" fill="#10b981" name="transactions" />
                    <Line 
                      yAxisId="right" 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#2563eb" 
                      strokeWidth={3}
                      name="value"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Category Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="mr-2 h-5 w-5" />
              EMI Performance by Category
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                <BarChart data={emiData.categoryBreakdown}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis yAxisId="left" tickFormatter={(value) => formatNumber(value)} />
                  <YAxis yAxisId="right" orientation="right" tickFormatter={(value) => `₹${value / 1000}K`} />
                  <Tooltip 
                    formatter={(value: number, name: string) => [
                      name === 'count' ? formatNumber(value) : formatCurrency(value),
                      name === 'count' ? 'Transactions' : 'Value'
                    ]}
                  />
                  <Bar yAxisId="left" dataKey="count" fill="#8b5cf6" name="count" />
                  <Bar yAxisId="right" dataKey="value" fill="#f59e0b" name="value" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* EMI Insights & Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>EMI Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-start space-x-3">
                  <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-900">Growing EMI Adoption</h4>
                    <p className="text-sm text-blue-700 mt-1">
                      EMI conversion rate has increased by 2.1% this month, with 12-month tenure being most popular.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="flex items-start space-x-3">
                  <Target className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-green-900">High-Value Categories</h4>
                    <p className="text-sm text-green-700 mt-1">
                      Smartphones and Laptops drive 61% of EMI value, showing strong customer preference for electronics.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-4 bg-yellow-50 rounded-lg">
                <div className="flex items-start space-x-3">
                  <Calendar className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-yellow-900">Tenure Optimization</h4>
                    <p className="text-sm text-yellow-700 mt-1">
                      Consider promoting 18-month EMI for higher-value transactions to increase average order value.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recommended Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900">Promote 0% EMI Offers</h4>
                    <p className="text-sm text-gray-600">For transactions above ₹25,000</p>
                  </div>
                  <Button size="sm">Create Offer</Button>
                </div>
                
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900">Target Dormant Customers</h4>
                    <p className="text-sm text-gray-600">With attractive EMI options</p>
                  </div>
                  <Button size="sm">Create Campaign</Button>
                </div>
                
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900">Optimize Tenure Mix</h4>
                    <p className="text-sm text-gray-600">Promote longer tenures for higher AOV</p>
                  </div>
                  <Button size="sm">View Strategy</Button>
                </div>
                
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900">Category-Specific EMI</h4>
                    <p className="text-sm text-gray-600">Customize EMI options by product category</p>
                  </div>
                  <Button size="sm">Configure</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  )
}
