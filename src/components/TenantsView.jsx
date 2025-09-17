import React from 'react'
import { useData } from '../context/DataContext'
import { Phone, Mail, Calendar, DollarSign } from 'lucide-react'
import { Card } from './ui/Card'

export function TenantsView() {
  const { tenants, leases, units, properties } = useData()

  const enrichedTenants = tenants.map(tenant => {
    const lease = leases.find(l => l.leaseId === tenant.leaseId)
    const unit = units.find(u => u.unitId === lease?.unitId)
    const property = properties.find(p => p.propertyId === unit?.propertyId)
    
    return {
      ...tenant,
      lease,
      unit,
      property
    }
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Tenants</h1>
          <p className="text-text-secondary mt-1">Manage tenant information and communication</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {enrichedTenants.map((tenant) => (
          <Card key={tenant.tenantId} className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-semibold text-lg">
                {tenant.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-semibold">{tenant.name}</h3>
                <p className="text-sm text-text-secondary">
                  {tenant.property?.address} - Unit {tenant.unit?.unitNumber}
                </p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail size={16} className="text-text-secondary" />
                <span>{tenant.email}</span>
              </div>
              
              <div className="flex items-center gap-3 text-sm">
                <Phone size={16} className="text-text-secondary" />
                <span>{tenant.phone}</span>
              </div>
              
              {tenant.lease && (
                <>
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar size={16} className="text-text-secondary" />
                    <span>
                      {new Date(tenant.lease.startDate).toLocaleDateString()} - {new Date(tenant.lease.endDate).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3 text-sm">
                    <DollarSign size={16} className="text-text-secondary" />
                    <span>${tenant.lease.rentAmount}/month</span>
                  </div>
                </>
              )}
            </div>
            
            <div className="mt-4 pt-4 border-t border-border">
              <div className="flex items-center justify-between">
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  tenant.lease?.status === 'active' 
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                    : 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
                }`}>
                  {tenant.lease?.status || 'No lease'}
                </span>
                
                {tenant.lease?.autoRenewalEnabled && (
                  <span className="text-xs text-accent">Auto-renewal enabled</span>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}