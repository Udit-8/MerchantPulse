import { MainLayout } from '@/components/layout/main-layout'
import { MetricsOverview } from '@/components/dashboard/metrics-overview'
import { StoreHealthCards } from '@/components/dashboard/store-health-cards'

export default function Home() {
  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back!</h1>
          <p className="text-gray-600 mt-2">
            Here's what's happening with your store today.
          </p>
        </div>

        {/* Key Metrics */}
        <MetricsOverview />

        {/* Store Health Cards */}
        <StoreHealthCards />
      </div>
    </MainLayout>
  )
}