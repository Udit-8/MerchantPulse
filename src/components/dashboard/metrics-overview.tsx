'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrency, formatNumber, formatPercentage, getChangeColor } from '@/lib/utils'
import { TrendingUp, TrendingDown, Users, CreditCard, ShoppingBag, DollarSign } from 'lucide-react'
import { mockDashboardMetrics } from '@/data/mockData'

const metrics = [
  {
    title: 'Total Revenue',
    value: formatCurrency(mockDashboardMetrics.totalRevenue),
    change: mockDashboardMetrics.revenueGrowth,
    icon: DollarSign,
    description: 'vs last month'
  },
  {
    title: 'Total Transactions',
    value: formatNumber(mockDashboardMetrics.totalTransactions),
    change: mockDashboardMetrics.transactionGrowth,
    icon: CreditCard,
    description: 'vs last month'
  },
  {
    title: 'Total Customers',
    value: formatNumber(mockDashboardMetrics.totalCustomers),
    change: mockDashboardMetrics.customerGrowth,
    icon: Users,
    description: 'vs last month'
  },
  {
    title: 'Average Order Value',
    value: formatCurrency(mockDashboardMetrics.averageOrderValue),
    change: mockDashboardMetrics.aovGrowth,
    icon: ShoppingBag,
    description: 'vs last month'
  }
]

export function MetricsOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric) => {
        const isPositive = metric.change > 0
        const Icon = metric.icon
        const TrendIcon = isPositive ? TrendingUp : TrendingDown
        
        return (
          <Card key={metric.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {metric.title}
              </CardTitle>
              <Icon className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {metric.value}
              </div>
              <div className="flex items-center space-x-1 text-xs">
                <TrendIcon className={`h-3 w-3 ${getChangeColor(isPositive ? 'increase' : 'decrease')}`} />
                <span className={getChangeColor(isPositive ? 'increase' : 'decrease')}>
                  {formatPercentage(Math.abs(metric.change))}
                </span>
                <span className="text-gray-500">{metric.description}</span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
