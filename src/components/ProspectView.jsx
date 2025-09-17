import React, { useState } from 'react'
import { useData } from '../context/DataContext'
import { Plus, Phone, Mail, Star } from 'lucide-react'
import { Card } from './ui/Card'
import { Button } from './ui/Button'
import { Modal } from './ui/Modal'

export function ProspectView() {
  const { prospects, addProspect, updateProspect } = useData()
  const [showAddModal, setShowAddModal] = useState(false)
  const [newProspect, setNewProspect] = useState({
    name: '',
    email: '',
    phone: '',
    interestLevel: 'medium'
  })

  const handleAddProspect = (e) => {
    e.preventDefault()
    addProspect(newProspect)
    setNewProspect({ name: '', email: '', phone: '', interestLevel: 'medium' })
    setShowAddModal(false)
  }

  const handleStatusUpdate = (prospectId, newStatus) => {
    updateProspect(prospectId, { status: newStatus })
  }

  const getInterestColor = (level) => {
    switch (level) {
      case 'high': return 'text-green-600'
      case 'medium': return 'text-yellow-600'
      case 'low': return 'text-gray-600'
      default: return 'text-gray-600'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      case 'contacted': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'application-submitted': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'qualified': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400'
      case 'closed': return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const statusOptions = [
    'new',
    'contacted', 
    'application-submitted',
    'qualified',
    'closed'
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Prospects</h1>
          <p className="text-text-secondary mt-1">Manage potential tenants and leads</p>
        </div>
        <Button onClick={() => setShowAddModal(true)} className="flex items-center gap-2">
          <Plus size={16} />
          Add Prospect
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {prospects.map((prospect) => (
          <Card key={prospect.prospectId} className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-semibold text-lg">
                {prospect.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate">{prospect.name}</h3>
                <div className="flex items-center gap-1">
                  <Star size={14} className={getInterestColor(prospect.interestLevel)} />
                  <span className={`text-sm ${getInterestColor(prospect.interestLevel)}`}>
                    {prospect.interestLevel} interest
                  </span>
                </div>
              </div>
            </div>
            
            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-3 text-sm">
                <Mail size={16} className="text-text-secondary" />
                <span className="truncate">{prospect.email}</span>
              </div>
              
              <div className="flex items-center gap-3 text-sm">
                <Phone size={16} className="text-text-secondary" />
                <span>{prospect.phone}</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Status:</span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(prospect.status)}`}>
                  {prospect.status.replace('-', ' ')}
                </span>
              </div>
              
              <select
                value={prospect.status}
                onChange={(e) => handleStatusUpdate(prospect.prospectId, e.target.value)}
                className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              >
                {statusOptions.map(status => (
                  <option key={status} value={status}>
                    {status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </option>
                ))}
              </select>
              
              <div className="flex gap-2 pt-2">
                <button className="flex-1 text-xs bg-primary/10 text-primary px-3 py-2 rounded hover:bg-primary/20">
                  Call
                </button>
                <button className="flex-1 text-xs bg-accent/10 text-accent px-3 py-2 rounded hover:bg-accent/20">
                  Email
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Prospect">
        <form onSubmit={handleAddProspect} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <input
              type="text"
              value={newProspect.name}
              onChange={(e) => setNewProspect(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              placeholder="Enter prospect's name"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={newProspect.email}
              onChange={(e) => setNewProspect(prev => ({ ...prev, email: e.target.value }))}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              placeholder="prospect@email.com"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Phone</label>
            <input
              type="tel"
              value={newProspect.phone}
              onChange={(e) => setNewProspect(prev => ({ ...prev, phone: e.target.value }))}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              placeholder="555-0123"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Interest Level</label>
            <select
              value={newProspect.interestLevel}
              onChange={(e) => setNewProspect(prev => ({ ...prev, interestLevel: e.target.value }))}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          
          <div className="flex gap-3 pt-4">
            <Button type="button" variant="secondary" onClick={() => setShowAddModal(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Add Prospect
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}