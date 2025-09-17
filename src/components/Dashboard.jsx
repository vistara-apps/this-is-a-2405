import React from 'react'
import { useData } from '../context/DataContext'
import { Building, Users, Wrench, TrendingUp, AlertCircle, DollarSign } from 'lucide-react'
import { Card } from './ui/Card'
import { StatsCard } from './ui/StatsCard'

export function Dashboard() {
  const { properties, maintenanceRequests, getPortfolioMetrics } = useData()
  const metrics = getPortfolioMetrics()

  const recentMaintenance = maintenanceRequests
    .filter(req => req.status === 'pending')
    .slice(0, 5)

  const upcomingRenewals = [
    { tenant: 'Sarah Johnson', unit: '101', endDate: '2024-12-31', daysLeft: 30 },
    { tenant: 'Mike Chen', unit: '102', endDate: '2025-01-31', daysLeft: 60 }
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-text-secondary mt-1">Overview of your property portfolio</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-lg text-sm font-medium">
          <TrendingUp size={16} />
          Portfolio performing well
        </div>
      </div>

      {/* Key Metrics */}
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
          title="Properties"
          value={metrics.totalProperties}
          subtitle={`${metrics.totalUnits} total units`}
          icon={Building}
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
          title="Maintenance"
          value={metrics.pendingMaintenance}
          subtitle="Pending requests"
          icon={Wrench}
          trend={metrics.pendingMaintenance > 5 ? "High" : "Normal"}
          positive={metrics.pendingMaintenance <= 5}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Properties */}
        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-4">Properties Overview</h3>
            <div className="space-y-4">
              {properties.slice(0, 3).map((property) => (
                <div key={property.propertyId} className="flex items-center gap-4 p-3 bg-background rounded-lg">
                  <img
                    src={property.image}
                    alt={property.address}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{property.address}</p>
                    <p className="text-sm text-text-secondary">{property.type}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">${property.totalRevenue}</p>
                    <p className="text-sm text-text-secondary">{property.occupancyRate}% occupied</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Maintenance Requests */}
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Maintenance</h3>
              {recentMaintenance.length > 0 && (
                <span className="flex items-center gap-1 text-sm text-orange-500">
                  <AlertCircle size={16} />
                  {recentMaintenance.length} pending
                </span>
              )}
            </div>
            <div className="space-y-3">
              {recentMaintenance.length > 0 ? (
                recentMaintenance.map((request) => (
                  <div key={request.requestId} className="flex items-start gap-3 p-3 bg-background rounded-lg">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      request.priority === 'high' ? 'bg-red-500' :
                      request.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{request.description}</p>
                      <p className="text-xs text-text-secondary mt-1">
                        Unit {request.unitId} • {new Date(request.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      request.priority === 'high' ? 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400' :
                      request.priority === 'medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400' :
                      'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                    }`}>
                      {request.priority}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-text-secondary">
                  <Wrench size={32} className="mx-auto mb-2 opacity-50" />
                  <p>No pending maintenance requests</p>
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>

      {/* Upcoming Renewals */}
      <Card>
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4">Upcoming Lease Renewals</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingRenewals.map((renewal, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-background rounded-lg">
                <div>
                  <p className="font-medium">{renewal.tenant}</p>
                  <p className="text-sm text-text-secondary">Unit {renewal.unit}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{renewal.daysLeft} days</p>
                  <p className="text-sm text-text-secondary">{renewal.endDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}