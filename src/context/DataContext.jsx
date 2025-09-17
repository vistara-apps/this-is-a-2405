import React, { createContext, useContext, useState, useEffect } from 'react'

const DataContext = createContext(null)

export function useData() {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

// Mock data generators
const generateMockProperties = () => [
  {
    propertyId: '1',
    ownerId: '1',
    address: '123 Oak Street, Downtown',
    type: 'Apartment Complex',
    numberOfUnits: 12,
    totalRevenue: 15600,
    occupancyRate: 92,
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop'
  },
  {
    propertyId: '2',
    ownerId: '1',
    address: '456 Pine Avenue, Midtown',
    type: 'Single Family',
    numberOfUnits: 1,
    totalRevenue: 2400,
    occupancyRate: 100,
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop'
  },
  {
    propertyId: '3',
    ownerId: '1',
    address: '789 Maple Drive, Suburbs',
    type: 'Duplex',
    numberOfUnits: 2,
    totalRevenue: 3200,
    occupancyRate: 50,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop'
  }
]

const generateMockUnits = () => [
  { unitId: '1', propertyId: '1', unitNumber: '101', rentAmount: 1300, leaseId: '1' },
  { unitId: '2', propertyId: '1', unitNumber: '102', rentAmount: 1300, leaseId: '2' },
  { unitId: '3', propertyId: '1', unitNumber: '201', rentAmount: 1400, leaseId: '3' },
  { unitId: '4', propertyId: '2', unitNumber: 'Main', rentAmount: 2400, leaseId: '4' },
  { unitId: '5', propertyId: '3', unitNumber: 'A', rentAmount: 1600, leaseId: '5' },
  { unitId: '6', propertyId: '3', unitNumber: 'B', rentAmount: 1600, leaseId: null }
]

const generateMockTenants = () => [
  { tenantId: '1', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '555-0101', leaseId: '1' },
  { tenantId: '2', name: 'Mike Chen', email: 'mike@email.com', phone: '555-0102', leaseId: '2' },
  { tenantId: '3', name: 'Lisa Rodriguez', email: 'lisa@email.com', phone: '555-0103', leaseId: '3' },
  { tenantId: '4', name: 'David Kim', email: 'david@email.com', phone: '555-0104', leaseId: '4' },
  { tenantId: '5', name: 'Emma Wilson', email: 'emma@email.com', phone: '555-0105', leaseId: '5' }
]

const generateMockLeases = () => [
  { leaseId: '1', unitId: '1', tenantId: '1', startDate: '2024-01-01', endDate: '2024-12-31', rentAmount: 1300, status: 'active', autoRenewalEnabled: true },
  { leaseId: '2', unitId: '2', tenantId: '2', startDate: '2024-02-01', endDate: '2025-01-31', rentAmount: 1300, status: 'active', autoRenewalEnabled: false },
  { leaseId: '3', unitId: '3', tenantId: '3', startDate: '2024-03-01', endDate: '2025-02-28', rentAmount: 1400, status: 'active', autoRenewalEnabled: true },
  { leaseId: '4', unitId: '4', tenantId: '4', startDate: '2024-01-15', endDate: '2025-01-14', rentAmount: 2400, status: 'active', autoRenewalEnabled: true },
  { leaseId: '5', unitId: '5', tenantId: '5', startDate: '2024-04-01', endDate: '2025-03-31', rentAmount: 1600, status: 'active', autoRenewalEnabled: false }
]

const generateMockMaintenanceRequests = () => [
  {
    requestId: '1',
    unitId: '1',
    reportedByTenantId: '1',
    description: 'Kitchen faucet is leaking constantly',
    priority: 'high',
    status: 'pending',
    assignedTo: null,
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
    AI_triage_score: 85
  },
  {
    requestId: '2',
    unitId: '2',
    reportedByTenantId: '2',
    description: 'Air conditioning not working properly',
    priority: 'medium',
    status: 'in-progress',
    assignedTo: 'HVAC Pro Services',
    createdAt: '2024-01-14T14:20:00Z',
    updatedAt: '2024-01-15T09:15:00Z',
    AI_triage_score: 70
  },
  {
    requestId: '3',
    unitId: '3',
    reportedByTenantId: '3',
    description: 'Light bulb needs replacement in bathroom',
    priority: 'low',
    status: 'completed',
    assignedTo: 'Maintenance Team',
    createdAt: '2024-01-13T16:45:00Z',
    updatedAt: '2024-01-14T11:30:00Z',
    AI_triage_score: 25
  }
]

const generateMockProspects = () => [
  {
    prospectId: '1',
    name: 'Jennifer Adams',
    email: 'jennifer@email.com',
    phone: '555-0201',
    interestLevel: 'high',
    status: 'contacted'
  },
  {
    prospectId: '2',
    name: 'Robert Taylor',
    email: 'robert@email.com',
    phone: '555-0202',
    interestLevel: 'medium',
    status: 'new'
  },
  {
    prospectId: '3',
    name: 'Maria Garcia',
    email: 'maria@email.com',
    phone: '555-0203',
    interestLevel: 'high',
    status: 'application-submitted'
  }
]

export function DataProvider({ children }) {
  const [properties, setProperties] = useState(generateMockProperties())
  const [units, setUnits] = useState(generateMockUnits())
  const [tenants, setTenants] = useState(generateMockTenants())
  const [leases, setLeases] = useState(generateMockLeases())
  const [maintenanceRequests, setMaintenanceRequests] = useState(generateMockMaintenanceRequests())
  const [prospects, setProspects] = useState(generateMockProspects())

  // Helper functions
  const addProperty = (property) => {
    const newProperty = {
      ...property,
      propertyId: Date.now().toString(),
      ownerId: '1',
      totalRevenue: 0,
      occupancyRate: 0
    }
    setProperties(prev => [...prev, newProperty])
    return newProperty
  }

  const addMaintenanceRequest = (request) => {
    const newRequest = {
      ...request,
      requestId: Date.now().toString(),
      status: 'pending',
      assignedTo: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      AI_triage_score: Math.floor(Math.random() * 100)
    }
    setMaintenanceRequests(prev => [...prev, newRequest])
    return newRequest
  }

  const updateMaintenanceRequest = (requestId, updates) => {
    setMaintenanceRequests(prev => 
      prev.map(req => 
        req.requestId === requestId 
          ? { ...req, ...updates, updatedAt: new Date().toISOString() }
          : req
      )
    )
  }

  const addProspect = (prospect) => {
    const newProspect = {
      ...prospect,
      prospectId: Date.now().toString(),
      status: 'new'
    }
    setProspects(prev => [...prev, newProspect])
    return newProspect
  }

  const updateProspect = (prospectId, updates) => {
    setProspects(prev => 
      prev.map(prospect => 
        prospect.prospectId === prospectId 
          ? { ...prospect, ...updates }
          : prospect
      )
    )
  }

  // Analytics calculations
  const getPortfolioMetrics = () => {
    const totalRevenue = properties.reduce((sum, prop) => sum + prop.totalRevenue, 0)
    const totalUnits = properties.reduce((sum, prop) => sum + prop.numberOfUnits, 0)
    const occupiedUnits = units.filter(unit => unit.leaseId).length
    const occupancyRate = totalUnits > 0 ? (occupiedUnits / totalUnits) * 100 : 0
    
    return {
      totalRevenue,
      totalUnits,
      occupiedUnits,
      occupancyRate,
      totalProperties: properties.length,
      pendingMaintenance: maintenanceRequests.filter(req => req.status === 'pending').length
    }
  }

  const value = {
    properties,
    units,
    tenants,
    leases,
    maintenanceRequests,
    prospects,
    addProperty,
    addMaintenanceRequest,
    updateMaintenanceRequest,
    addProspect,
    updateProspect,
    getPortfolioMetrics
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}