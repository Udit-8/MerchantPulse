'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { mockGiftCards, mockGiftCardPlaybooks } from '@/data/mockData'
import { formatCurrency, formatNumber, formatDate, formatDateTime } from '@/lib/utils'
import { 
  Gift, 
  Play, 
  Pause, 
  Plus, 
  Settings, 
  TrendingUp,
  Users,
  Zap,
  Clock,
  CheckCircle,
  AlertTriangle,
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
  Line
} from 'recharts'

// Sample data for gift card analytics
const giftCardMetrics = {
  totalActive: 1247,
  totalValue: 8450000,
  averageValue: 6780,
  utilizationRate: 68.5,
  reloadRate: 23.4
}

const giftCardTrend = [
  { month: 'Jul', issued: 180, reloaded: 45, redeemed: 120 },
  { month: 'Aug', issued: 210, reloaded: 52, redeemed: 145 },
  { month: 'Sep', issued: 245, reloaded: 68, redeemed: 165 },
  { month: 'Oct', issued: 280, reloaded: 78, redeemed: 190 },
  { month: 'Nov', issued: 320, reloaded: 89, redeemed: 220 }
]

export default function GiftCardsPage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Gift Card Activation & Reload Playbooks</h1>
            <p className="text-gray-600 mt-2">
              Automated workflows and analytics for gift card lifecycle management
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline">
              <Settings className="mr-2 h-4 w-4" />
              Playbook Settings
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Playbook
            </Button>
          </div>
        </div>

        {/* Gift Card Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Active Gift Cards
              </CardTitle>
              <Gift className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {formatNumber(giftCardMetrics.totalActive)}
              </div>
              <div className="flex items-center space-x-1 text-xs">
                <TrendingUp className="h-3 w-3 text-green-600" />
                <span className="text-green-600">+15.2%</span>
                <span className="text-gray-500">vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Value
              </CardTitle>
              <BarChart3 className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(giftCardMetrics.totalValue)}
              </div>
              <div className="flex items-center space-x-1 text-xs">
                <TrendingUp className="h-3 w-3 text-green-600" />
                <span className="text-green-600">+22.8%</span>
                <span className="text-gray-500">vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Average Value
              </CardTitle>
              <Users className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(giftCardMetrics.averageValue)}
              </div>
              <div className="flex items-center space-x-1 text-xs">
                <TrendingUp className="h-3 w-3 text-green-600" />
                <span className="text-green-600">+8.5%</span>
                <span className="text-gray-500">vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Utilization Rate
              </CardTitle>
              <CheckCircle className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {giftCardMetrics.utilizationRate}%
              </div>
              <div className="flex items-center space-x-1 text-xs">
                <TrendingUp className="h-3 w-3 text-green-600" />
                <span className="text-green-600">+3.2%</span>
                <span className="text-gray-500">vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Reload Rate
              </CardTitle>
              <Zap className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {giftCardMetrics.reloadRate}%
              </div>
              <div className="flex items-center space-x-1 text-xs">
                <TrendingUp className="h-3 w-3 text-green-600" />
                <span className="text-green-600">+5.7%</span>
                <span className="text-gray-500">vs last month</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Gift Card Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="mr-2 h-5 w-5" />
              Gift Card Activity Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                <LineChart data={giftCardTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="issued" stroke="#2563eb" strokeWidth={2} name="Issued" />
                  <Line type="monotone" dataKey="reloaded" stroke="#10b981" strokeWidth={2} name="Reloaded" />
                  <Line type="monotone" dataKey="redeemed" stroke="#f59e0b" strokeWidth={2} name="Redeemed" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Active Playbooks */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Active Playbooks</h2>
            <Button variant="outline" size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Create New Playbook
            </Button>
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            {mockGiftCardPlaybooks.map((playbook) => (
              <Card key={playbook.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-lg ${
                        playbook.type === 'activation' ? 'bg-blue-100' :
                        playbook.type === 'reload' ? 'bg-green-100' : 'bg-yellow-100'
                      }`}>
                        {playbook.type === 'activation' ? (
                          <Gift className={`h-5 w-5 ${
                            playbook.type === 'activation' ? 'text-blue-600' :
                            playbook.type === 'reload' ? 'text-green-600' : 'text-yellow-600'
                          }`} />
                        ) : playbook.type === 'reload' ? (
                          <Zap className="h-5 w-5 text-green-600" />
                        ) : (
                          <Clock className="h-5 w-5 text-yellow-600" />
                        )}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{playbook.name}</CardTitle>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge variant="outline">
                            {playbook.type.charAt(0).toUpperCase() + playbook.type.slice(1)}
                          </Badge>
                          <span className="text-sm text-gray-500">
                            Trigger: {playbook.trigger}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={playbook.isActive ? 'success' : 'secondary'}>
                        {playbook.isActive ? (
                          <>
                            <Play className="mr-1 h-3 w-3" />
                            Active
                          </>
                        ) : (
                          <>
                            <Pause className="mr-1 h-3 w-3" />
                            Paused
                          </>
                        )}
                      </Badge>
                      <Button variant="ghost" size="icon">
                        <Settings className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  {/* Conditions and Actions */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Conditions</h4>
                      <div className="space-y-1">
                        {playbook.conditions.map((condition, index) => (
                          <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            <span>{condition}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Actions</h4>
                      <div className="space-y-1">
                        {playbook.actions.map((action, index) => (
                          <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                            <Zap className="h-3 w-3 text-blue-500" />
                            <span>{action}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">
                        {formatNumber(playbook.performance.triggered)}
                      </div>
                      <p className="text-xs text-gray-600">Triggered</p>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">
                        {formatNumber(playbook.performance.successful)}
                      </div>
                      <p className="text-xs text-gray-600">Successful</p>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">
                        {formatCurrency(playbook.performance.revenue)}
                      </div>
                      <p className="text-xs text-gray-600">Revenue</p>
                    </div>
                  </div>

                  {/* Success Rate */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-gray-700">Success Rate:</span>
                      <Badge variant="success">
                        {((playbook.performance.successful / playbook.performance.triggered) * 100).toFixed(1)}%
                      </Badge>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                      <Button size="sm">
                        Edit Playbook
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Gift Card Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Gift Card Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockGiftCards.map((giftCard) => (
                <div key={giftCard.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${
                      giftCard.status === 'active' ? 'bg-green-500' : 
                      giftCard.status === 'redeemed' ? 'bg-blue-500' : 'bg-gray-500'
                    }`} />
                    <div>
                      <p className="font-medium text-gray-900">
                        Gift Card #{giftCard.id.slice(-6)}
                      </p>
                      <p className="text-sm text-gray-500">
                        Balance: {formatCurrency(giftCard.balance)} / {formatCurrency(giftCard.amount)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge 
                      variant={giftCard.status === 'active' ? 'success' : 
                               giftCard.status === 'redeemed' ? 'secondary' : 'error'}
                    >
                      {giftCard.status}
                    </Badge>
                    <p className="text-xs text-gray-500 mt-1">
                      {giftCard.lastUsedAt ? 
                        `Last used: ${formatDate(giftCard.lastUsedAt)}` : 
                        `Activated: ${formatDate(giftCard.activatedAt)}`
                      }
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
