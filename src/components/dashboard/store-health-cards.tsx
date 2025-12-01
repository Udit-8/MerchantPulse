'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatPercentage, getChangeColor, getStatusColor } from '@/lib/utils'
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, ExternalLink } from 'lucide-react'
import { mockStoreHealthCards } from '@/data/mockData'
import { LineChart, Line, ResponsiveContainer } from 'recharts'

export function StoreHealthCards() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Store Health Overview</h2>
        <Button variant="outline" size="sm">
          View All Insights
          <ExternalLink className="ml-2 h-4 w-4" />
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockStoreHealthCards.map((card) => {
          const isPositive = card.changeType === 'increase'
          const TrendIcon = isPositive ? TrendingUp : TrendingDown
          const StatusIcon = card.status === 'good' ? CheckCircle : AlertTriangle
          
          // Prepare trend data for mini chart
          const trendData = card.trend.map((value, index) => ({ value, index }))
          
          return (
            <Card key={card.id} className="relative">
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
                {/* Main Value */}
                <div className="text-2xl font-bold text-gray-900">
                  {card.value}
                </div>
                
                {/* Change Indicator */}
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1">
                    <TrendIcon className={`h-3 w-3 ${getChangeColor(card.changeType)}`} />
                    <span className={`text-sm font-medium ${getChangeColor(card.changeType)}`}>
                      {formatPercentage(Math.abs(card.change))}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">{card.period}</span>
                </div>
                
                {/* Mini Trend Chart */}
                <div className="h-12 w-full">
                  <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                    <LineChart data={trendData}>
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke={card.changeType === 'increase' ? '#10b981' : '#ef4444'} 
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                
                {/* Insight */}
                <div className="space-y-2">
                  <p className="text-sm text-gray-700">{card.insight}</p>
                  {card.actionable && (
                    <Button variant="outline" size="sm" className="w-full">
                      Take Action
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
