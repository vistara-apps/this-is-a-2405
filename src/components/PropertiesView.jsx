import React, { useState } from 'react'
import { useData } from '../context/DataContext'
import { Plus, MapPin, Users, DollarSign } from 'lucide-react'
import { Card } from './ui/Card'
import { Modal } from './ui/Modal'
import { Button } from './ui/Button'

export function PropertiesView() {
  const { properties, addProperty } = useData()
  const [showAddModal, setShowAddModal] = useState(false)
  const [newProperty, setNewProperty] = useState({
    address: '',
    type: 'Apartment Complex',
    numberOfUnits: 1
  })

  const handleAddProperty = (e) => {
    e.preventDefault()
    addProperty(newProperty)
    setNewProperty({ address: '', type: 'Apartment Complex', numberOfUnits: 1 })
    setShowAddModal(false)
  }

  const propertyTypes = [
    'Apartment Complex',
    'Single Family',
    'Duplex',
    'Townhouse',
    'Condo',
    'Commercial'
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Properties</h1>
          <p className="text-text-secondary mt-1">Manage your property portfolio</p>
        </div>
        <Button onClick={() => setShowAddModal(true)} className="flex items-center gap-2">
          <Plus size={16} />
          Add Property
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <Card key={property.propertyId} className="overflow-hidden hover:shadow-lg transition-shadow">
            <img
              src={property.image}
              alt={property.address}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold mb-1">{property.type}</h3>
                  <div className="flex items-center gap-1 text-text-secondary text-sm">
                    <MapPin size={14} />
                    {property.address}
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-text-secondary" />
                  <span className="text-sm">{property.numberOfUnits} units</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign size={16} className="text-text-secondary" />
                  <span className="text-sm">${property.totalRevenue}/mo</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Occupancy</p>
                  <p className="font-semibold">{property.occupancyRate}%</p>
                </div>
                <div className="w-16 h-2 bg-background rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-accent rounded-full transition-all duration-300"
                    style={{ width: `${property.occupancyRate}%` }}
                  />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Property">
        <form onSubmit={handleAddProperty} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Property Address</label>
            <input
              type="text"
              value={newProperty.address}
              onChange={(e) => setNewProperty(prev => ({ ...prev, address: e.target.value }))}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              placeholder="123 Main Street, City, State"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Property Type</label>
            <select
              value={newProperty.type}
              onChange={(e) => setNewProperty(prev => ({ ...prev, type: e.target.value }))}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            >
              {propertyTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Number of Units</label>
            <input
              type="number"
              min="1"
              value={newProperty.numberOfUnits}
              onChange={(e) => setNewProperty(prev => ({ ...prev, numberOfUnits: parseInt(e.target.value) }))}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            />
          </div>
          
          <div className="flex gap-3 pt-4">
            <Button type="button" variant="secondary" onClick={() => setShowAddModal(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Add Property
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}