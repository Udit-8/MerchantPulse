import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { mockCustomers } from '@/data/mockData'
import { formatCurrency, formatNumber, formatDate, getStatusColor } from '@/lib/utils'
import { 
  User, 
  Phone, 
  Mail, 
  CreditCard, 
  Smartphone, 
  Link, 
  Search,
  Filter,
  MoreHorizontal,
  UserCheck
} from 'lucide-react'

export default function CustomersPage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Customer Identity Stitching</h1>
            <p className="text-gray-600 mt-2">
              Unified customer profiles across all touchpoints and payment methods
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
            <Button>
              <Link className="mr-2 h-4 w-4" />
              Merge Duplicates
            </Button>
          </div>
        </div>

        {/* Search and Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <UserCheck className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">
                    {formatNumber(mockCustomers.length)}
                  </div>
                  <p className="text-sm text-gray-600">Unified Profiles</p>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="lg:col-span-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, phone, email, or payment method..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Customer Profiles */}
        <div className="grid grid-cols-1 gap-6">
          {mockCustomers.map((customer) => (
            <Card key={customer.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                      <User className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{customer.name}</CardTitle>
                      <p className="text-sm text-gray-500">
                        Customer since {formatDate(customer.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge 
                      variant={customer.status === 'active' ? 'success' : 
                               customer.status === 'dormant' ? 'warning' : 'secondary'}
                    >
                      {customer.status}
                    </Badge>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Customer Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-lg font-semibold text-gray-900">
                      {formatNumber(customer.totalTransactions)}
                    </div>
                    <p className="text-xs text-gray-600">Transactions</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-lg font-semibold text-gray-900">
                      {formatCurrency(customer.totalSpent)}
                    </div>
                    <p className="text-xs text-gray-600">Total Spent</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-lg font-semibold text-gray-900">
                      {formatCurrency(customer.averageOrderValue)}
                    </div>
                    <p className="text-xs text-gray-600">Avg Order Value</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-lg font-semibold text-gray-900">
                      {formatDate(customer.lastTransactionAt)}
                    </div>
                    <p className="text-xs text-gray-600">Last Purchase</p>
                  </div>
                </div>

                {/* Identity Mapping */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Contact Information */}
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-900 flex items-center">
                      <Mail className="mr-2 h-4 w-4" />
                      Contact Information
                    </h4>
                    <div className="space-y-2 pl-6">
                      <div className="flex items-center space-x-2">
                        <Phone className="h-3 w-3 text-gray-400" />
                        <span className="text-sm text-gray-700">{customer.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Mail className="h-3 w-3 text-gray-400" />
                        <span className="text-sm text-gray-700">{customer.email}</span>
                      </div>
                      {customer.upiVpa && (
                        <div className="flex items-center space-x-2">
                          <Smartphone className="h-3 w-3 text-gray-400" />
                          <span className="text-sm text-gray-700">{customer.upiVpa}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Payment Methods */}
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-900 flex items-center">
                      <CreditCard className="mr-2 h-4 w-4" />
                      Payment Methods
                    </h4>
                    <div className="space-y-2 pl-6">
                      <div className="text-sm text-gray-700">
                        <span className="font-medium">{customer.cardTokens.length}</span> Card(s) linked
                      </div>
                      <div className="text-sm text-gray-700">
                        <span className="font-medium">{customer.pgEmails.length}</span> PG Email(s)
                      </div>
                      {customer.upiVpa && (
                        <div className="text-sm text-gray-700">
                          UPI VPA verified
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Customer Segments */}
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-900">Customer Segments</h4>
                  <div className="flex flex-wrap gap-2">
                    {customer.segments.map((segment) => (
                      <Badge key={segment} variant="outline" className="text-xs">
                        {segment.replace('_', ' ').toUpperCase()}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end space-x-2 pt-4 border-t border-gray-200">
                  <Button variant="outline" size="sm">
                    View Full Profile
                  </Button>
                  <Button variant="outline" size="sm">
                    Transaction History
                  </Button>
                  <Button size="sm">
                    Create Offer
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center">
          <Button variant="outline">
            Load More Customers
          </Button>
        </div>
      </div>
    </MainLayout>
  )
}
