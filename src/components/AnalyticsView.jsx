import React from 'react'
import { useData } from '../context/DataContext'
import { TrendingUp, DollarSign, Building, Users, Calendar } from 'lucide-react'
import { Card } from './ui/Card'
import { StatsCard } from './ui/StatsCard'

export function AnalyticsView() {
  const { getPortfolioMetrics, properties, leases } = useData()
  const metrics = getPortfolioMetrics()

  // Mock revenue data for the chart
  const revenueData = [
    { month: 'Jan', revenue: 18200 },
    { month: 'Feb', revenue: 19800 },
    { month: 'Mar', revenue: 20100 },
    { month: 'Apr', revenue: 21300 },
    { month: 'May', revenue: 20800 },
    { month: 'Jun', revenue: 21200 }
  ]

  const maxRevenue = Math.max(...revenueData.map(d => d.revenue))

  // Lease expiration analysis
  const leaseExpirations = leases.reduce((acc, lease) => {
    const endDate = new Date(lease.endDate)
    const now = new Date()
    const monthsUntilExpiry = Math.ceil((endDate - now) / (1000 * 60 * 60 * 24 * 30))
    
    if (monthsUntilExpiry <= 3) acc.soon++
    else if (monthsUntilExpiry <= 6) acc.upcoming++
    else acc.stable++
    
    return acc
  }, { soon: 0, upcoming: 0, stable: 0 })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Analytics</h1>
          <p className="text-text-secondary mt-1">Portfolio performance insights</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-lg text-sm font-medium">
          <TrendingUp size={16} />
          12% growth this month
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Revenue"
          value={`$${metrics.totalRevenue.toLocaleString()}`}
          subtitle="Monthly rental income"
          icon={DollarSign}
          trend="+12%"
          positive={true}
        />
        <StatsCard
          title="Average Rent"
          value={`$${Math.round(metrics.totalRevenue / metrics.occupiedUnits) || 0}`}
          subtitle="Per occupied unit"
          icon={Building}
          trend="+3%"
          positive={true}
        />
        <StatsCard
          title="Occupancy Rate"
          value={`${metrics.occupancyRate.toFixed(1)}%`}
          subtitle={`${metrics.occupiedUnits}/${metrics.totalUnits} occupied`}
          icon={Users}
          trend="+5%"
          positive={true}
        />
        <StatsCard
          title="Portfolio ROI"
          value="8.4%"
          subtitle="Annual return"
          icon={TrendingUp}
          trend="+1.2%"
          positive={true}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Revenue Trend</h3>
          <div className="space-y-4">
            {revenueData.map((data, index) => (
              <div key={data.month} className="flex items-center gap-4">
                <div className="w-12 text-sm font-medium">{data.month}</div>
                <div className="flex-1 bg-background rounded-full h-3 overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ 
                      width: `${(data.revenue / maxRevenue) * 100}%`,
                      transitionDelay: `${index * 100}ms`
                    }}
                  />
                </div>
                <div className="w-20 text-sm font-semibold text-right">
                  ${(data.revenue / 1000).toFixed(1)}k
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Lease Expirations */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Lease Expirations</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <div className="flex items-center gap-3">
                <Calendar size={20} className="text-red-500" />
                <div>
                  <p className="font-medium">Expiring Soon</p>
                  <p className="text-sm text-text-secondary">Next 3 months</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-red-500">{leaseExpirations.soon}</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <div className="flex items-center gap-3">
                <Calendar size={20} className="text-yellow-500" />
                <div>
                  <p className="font-medium">Upcoming</p>
                  <p className="text-sm text-text-secondary">3-6 months</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-yellow-500">{leaseExpirations.upcoming}</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div className="flex items-center gap-3">
                <Calendar size={20} className="text-green-500" />
                <div>
                  <p className="font-medium">Stable</p>
                  <p className="text-sm text-text-secondary">6+ months</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-green-500">{leaseExpirations.stable}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Property Performance */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Property Performance</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4">Property</th>
                <th className="text-left py-3 px-4">Type</th>
                <th className="text-left py-3 px-4">Units</th>
                <th className="text-left py-3 px-4">Occupancy</th>
                <th className="text-left py-3 px-4">Revenue</th>
                <th className="text-left py-3 px-4">Performance</th>
              </tr>
            </thead>
            <tbody>
              {properties.map((property) => (
                <tr key={property.propertyId} className="border-b border-border/50">
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium">{property.address}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-text-secondary">{property.type}</td>
                  <td className="py-3 px-4">{property.numberOfUnits}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span>{property.occupancyRate}%</span>
                      <div className="w-16 h-2 bg-background rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-accent rounded-full"
                          style={{ width: `${property.occupancyRate}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-semibold">${property.totalRevenue}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      property.occupancyRate >= 90 
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                        : property.occupancyRate >= 70
                        ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
                        : 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
                    }`}>
                      {property.occupancyRate >= 90 ? 'Excellent' : 
                       property.occupancyRate >= 70 ? 'Good' : 'Needs Attention'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}