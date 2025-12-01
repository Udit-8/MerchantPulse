'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { mockStoreHealthCards, mockTransactions } from '@/data/mockData'
import { formatCurrency, formatNumber, formatDateTime, getStatusColor } from '@/lib/utils'
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Activity, Clock } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

// Sample data for charts
const revenueData = [
  { name: 'Mon', revenue: 180000, transactions: 45 },
  { name: 'Tue', revenue: 195000, transactions: 52 },
  { name: 'Wed', revenue: 210000, transactions: 48 },
  { name: 'Thu', revenue: 225000, transactions: 58 },
  { name: 'Fri', revenue: 245000, transactions: 62 },
  { name: 'Sat', revenue: 280000, transactions: 71 },
  { name: 'Sun', revenue: 220000, transactions: 55 }
]

const categoryData = [
  { category: 'Smartphones', revenue: 850000, percentage: 34 },
  { category: 'Laptops', revenue: 620000, percentage: 25 },
  { category: 'Accessories', revenue: 480000, percentage: 19 },
  { category: 'Home Appliances', revenue: 550000, percentage: 22 }
]

export default function InsightsPage() {
  const recentTransactions = mockTransactions.slice(0, 5)
  
  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Daily Insights</h1>
            <p className="text-gray-600 mt-2">
              Real-time analytics and actionable insights for your store
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Badge variant="outline" className="text-green-700 border-green-200 bg-green-50">
              <Activity className="mr-1 h-3 w-3" />
              Live Data
            </Badge>
            <Button variant="outline">
              <Clock className="mr-2 h-4 w-4" />
              Last updated: 2 mins ago
            </Button>
          </div>
        </div>

        {/* Store Health Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockStoreHealthCards.map((card) => {
            const isPositive = card.changeType === 'increase'
            const TrendIcon = isPositive ? TrendingUp : TrendingDown
            const StatusIcon = card.status === 'good' ? CheckCircle : AlertTriangle
            
            return (
              <Card key={card.id} className="relative hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-gray-600">
                      {card.title}
                    </CardTitle>
                    <Badge 
                      variant={card.status === 'good' ? 'success' : card.status === 'warning' ? 'warning' : 'error'}
                      className="text-xs"
                    >
                      <StatusIcon className="mr-1 h-3 w-3" />
                      {card.status}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="text-3xl font-bold text-gray-900">
                    {card.value}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <TrendIcon className={`h-4 w-4 ${isPositive ? 'text-green-600' : 'text-red-600'}`} />
                      <span className={`text-sm font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                        {Math.abs(card.change)}%
                      </span>
                    </div>
                    <span className="text-sm text-gray-500">{card.period}</span>
                  </div>
                  
                  <div className="space-y-3">
                    <p className="text-sm text-gray-700">{card.insight}</p>
                    {card.actionable && (
                      <Button variant="outline" size="sm" className="w-full">
                        View Recommendations
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Weekly Revenue Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis tickFormatter={(value) => `₹${value / 1000}K`} />
                    <Tooltip 
                      formatter={(value: number) => [formatCurrency(value), 'Revenue']}
                      labelFormatter={(label) => `Day: ${label}`}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="#2563eb" 
                      strokeWidth={3}
                      dot={{ fill: '#2563eb', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Category Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Category Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                  <BarChart data={categoryData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis tickFormatter={(value) => `₹${value / 1000}K`} />
                    <Tooltip 
                      formatter={(value: number) => [formatCurrency(value), 'Revenue']}
                    />
                    <Bar dataKey="revenue" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${
                      transaction.status === 'success' ? 'bg-green-500' : 
                      transaction.status === 'failed' ? 'bg-red-500' : 'bg-yellow-500'
                    }`} />
                    <div>
                      <p className="font-medium text-gray-900">
                        {formatCurrency(transaction.amount)}
                      </p>
                      <p className="text-sm text-gray-500">
                        {transaction.category} • {transaction.paymentMethod.toUpperCase()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge 
                      variant={transaction.status === 'success' ? 'success' : 
                               transaction.status === 'failed' ? 'error' : 'warning'}
                    >
                      {transaction.status}
                    </Badge>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatDateTime(transaction.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
