'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { 
  LayoutDashboard, 
  Users, 
  TrendingUp, 
  UserCheck, 
  CreditCard, 
  Gift, 
  Target,
  Store
} from 'lucide-react'

const navigation = [
  {
    name: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
  },
  {
    name: 'Daily Insights',
    href: '/insights',
    icon: TrendingUp,
  },
  {
    name: 'Customer Identity',
    href: '/customers',
    icon: UserCheck,
  },
  {
    name: 'Segmentation',
    href: '/segments',
    icon: Users,
  },
  {
    name: 'EMI Intelligence',
    href: '/emi',
    icon: CreditCard,
  },
  {
    name: 'Gift Cards',
    href: '/gift-cards',
    icon: Gift,
  },
  {
    name: 'Offer Engine',
    href: '/offers',
    icon: Target,
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col bg-white border-r border-gray-200">
      {/* Logo */}
      <div className="flex h-16 items-center px-6 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Store className="h-8 w-8 text-blue-600" />
          <div>
            <h1 className="text-xl font-bold text-gray-900">MerchantPulse</h1>
            <p className="text-xs text-gray-500">PineLabs Growth Console</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors',
                isActive
                  ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                  : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              <item.icon className={cn(
                'mr-3 h-5 w-5',
                isActive ? 'text-blue-700' : 'text-gray-400'
              )} />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* Merchant Info */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
            <Store className="h-5 w-5 text-blue-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              TechMart Electronics
            </p>
            <p className="text-xs text-gray-500 truncate">
              Mumbai, Maharashtra
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
