import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { mockSegments } from '@/data/mockData'
import { formatCurrency, formatNumber, formatDate } from '@/lib/utils'
import { 
  Users, 
  Plus, 
  Settings, 
  TrendingUp,
  Target,
  Zap,
  Filter
} from 'lucide-react'

export default function SegmentsPage() {
  const autoSegments = mockSegments.filter(s => s.type === 'auto')
  const customSegments = mockSegments.filter(s => s.type === 'custom')

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Unified Segmentation Engine</h1>
            <p className="text-gray-600 mt-2">
              AI-powered customer segments for targeted marketing and personalized experiences
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline">
              <Settings className="mr-2 h-4 w-4" />
              Segment Settings
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Segment
            </Button>
          </div>
        </div>

        {/* Segment Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6 text-center">
              <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">
                {formatNumber(mockSegments.length)}
              </div>
              <p className="text-sm text-gray-600">Total Segments</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 text-center">
              <Zap className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">
                {formatNumber(autoSegments.length)}
              </div>
              <p className="text-sm text-gray-600">Auto Segments</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 text-center">
              <Target className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">
                {formatNumber(customSegments.length)}
              </div>
              <p className="text-sm text-gray-600">Custom Segments</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 text-center">
              <TrendingUp className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(mockSegments.reduce((sum, s) => sum + s.totalRevenue, 0))}
              </div>
              <p className="text-sm text-gray-600">Total Revenue</p>
            </CardContent>
          </Card>
        </div>

        {/* Auto Segments */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <Zap className="mr-2 h-5 w-5 text-green-600" />
              Auto-Generated Segments
            </h2>
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              Configure Rules
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {autoSegments.map((segment) => (
              <Card key={segment.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{segment.name}</CardTitle>
                      <p className="text-sm text-gray-500 mt-1">{segment.description}</p>
                    </div>
                    <Badge variant="success" className="text-xs">
                      <Zap className="mr-1 h-3 w-3" />
                      Auto
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">
                        {formatNumber(segment.customerCount)}
                      </div>
                      <p className="text-xs text-gray-600">Customers</p>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">
                        {formatCurrency(segment.averageOrderValue)}
                      </div>
                      <p className="text-xs text-gray-600">Avg Order</p>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">
                        {formatCurrency(segment.totalRevenue)}
                      </div>
                      <p className="text-xs text-gray-600">Revenue</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                    <span className="text-xs text-gray-500">
                      Updated {formatDate(segment.lastUpdated)}
                    </span>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        View Customers
                      </Button>
                      <Button size="sm">
                        Create Campaign
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Custom Segments */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <Target className="mr-2 h-5 w-5 text-purple-600" />
              Custom Segments
            </h2>
            <Button variant="outline" size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Create Custom Segment
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {customSegments.map((segment) => (
              <Card key={segment.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{segment.name}</CardTitle>
                      <p className="text-sm text-gray-500 mt-1">{segment.description}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      <Target className="mr-1 h-3 w-3" />
                      Custom
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">
                        {formatNumber(segment.customerCount)}
                      </div>
                      <p className="text-xs text-gray-600">Customers</p>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">
                        {formatCurrency(segment.averageOrderValue)}
                      </div>
                      <p className="text-xs text-gray-600">Avg Order</p>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">
                        {formatCurrency(segment.totalRevenue)}
                      </div>
                      <p className="text-xs text-gray-600">Revenue</p>
                    </div>
                  </div>
                  
                  {/* Criteria Display */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-gray-700">Criteria:</h4>
                    <div className="flex flex-wrap gap-1">
                      {segment.criteria.emiUsage && (
                        <Badge variant="outline" className="text-xs">EMI Users</Badge>
                      )}
                      {segment.criteria.giftCardUsage && (
                        <Badge variant="outline" className="text-xs">Gift Card Users</Badge>
                      )}
                      {segment.criteria.totalSpent && (
                        <Badge variant="outline" className="text-xs">
                          Spend ₹{segment.criteria.totalSpent.min}+
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                    <span className="text-xs text-gray-500">
                      Created {formatDate(segment.createdAt)}
                    </span>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        Edit Rules
                      </Button>
                      <Button size="sm">
                        Create Campaign
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
