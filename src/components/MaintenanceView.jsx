import React, { useState } from 'react'
import { useData } from '../context/DataContext'
import { Plus, AlertTriangle, Clock, CheckCircle, User } from 'lucide-react'
import { Card } from './ui/Card'
import { Button } from './ui/Button'
import { Modal } from './ui/Modal'

export function MaintenanceView() {
  const { maintenanceRequests, addMaintenanceRequest, updateMaintenanceRequest, units, tenants } = useData()
  const [showAddModal, setShowAddModal] = useState(false)
  const [newRequest, setNewRequest] = useState({
    unitId: '',
    reportedByTenantId: '',
    description: '',
    priority: 'medium'
  })

  const handleAddRequest = (e) => {
    e.preventDefault()
    addMaintenanceRequest(newRequest)
    setNewRequest({ unitId: '', reportedByTenantId: '', description: '', priority: 'medium' })
    setShowAddModal(false)
  }

  const handleUpdateStatus = (requestId, newStatus) => {
    updateMaintenanceRequest(requestId, { status: newStatus })
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return <Clock size={16} className="text-yellow-500" />
      case 'in-progress': return <AlertTriangle size={16} className="text-blue-500" />
      case 'completed': return <CheckCircle size={16} className="text-green-500" />
      default: return <Clock size={16} className="text-gray-500" />
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'medium': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'low': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const enrichedRequests = maintenanceRequests.map(request => {
    const unit = units.find(u => u.unitId === request.unitId)
    const tenant = tenants.find(t => t.tenantId === request.reportedByTenantId)
    return { ...request, unit, tenant }
  })

  const sortedRequests = enrichedRequests.sort((a, b) => {
    // Sort by priority (high -> medium -> low) then by date
    const priorityOrder = { high: 3, medium: 2, low: 1 }
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[b.priority] - priorityOrder[a.priority]
    }
    return new Date(b.createdAt) - new Date(a.createdAt)
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Maintenance</h1>
          <p className="text-text-secondary mt-1">Manage property maintenance requests</p>
        </div>
        <Button onClick={() => setShowAddModal(true)} className="flex items-center gap-2">
          <Plus size={16} />
          New Request
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Requests */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Clock size={20} className="text-yellow-500" />
            Pending ({sortedRequests.filter(r => r.status === 'pending').length})
          </h3>
          <div className="space-y-3">
            {sortedRequests.filter(r => r.status === 'pending').map(request => (
              <div key={request.requestId} className="p-3 bg-background rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(request.priority)}`}>
                    {request.priority}
                  </span>
                  <span className="text-xs text-text-secondary">
                    AI Score: {request.AI_triage_score}
                  </span>
                </div>
                <p className="text-sm font-medium mb-1">{request.description}</p>
                <p className="text-xs text-text-secondary mb-2">
                  Unit {request.unit?.unitNumber} • {request.tenant?.name}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleUpdateStatus(request.requestId, 'in-progress')}
                    className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200 dark:bg-blue-900/20 dark:text-blue-400"
                  >
                    Start
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* In Progress */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle size={20} className="text-blue-500" />
            In Progress ({sortedRequests.filter(r => r.status === 'in-progress').length})
          </h3>
          <div className="space-y-3">
            {sortedRequests.filter(r => r.status === 'in-progress').map(request => (
              <div key={request.requestId} className="p-3 bg-background rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(request.priority)}`}>
                    {request.priority}
                  </span>
                </div>
                <p className="text-sm font-medium mb-1">{request.description}</p>
                <p className="text-xs text-text-secondary mb-2">
                  Unit {request.unit?.unitNumber} • {request.tenant?.name}
                </p>
                {request.assignedTo && (
                  <p className="text-xs text-accent mb-2 flex items-center gap-1">
                    <User size={12} />
                    {request.assignedTo}
                  </p>
                )}
                <button
                  onClick={() => handleUpdateStatus(request.requestId, 'completed')}
                  className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded hover:bg-green-200 dark:bg-green-900/20 dark:text-green-400"
                >
                  Complete
                </button>
              </div>
            ))}
          </div>
        </Card>

        {/* Completed */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <CheckCircle size={20} className="text-green-500" />
            Completed ({sortedRequests.filter(r => r.status === 'completed').length})
          </h3>
          <div className="space-y-3">
            {sortedRequests.filter(r => r.status === 'completed').map(request => (
              <div key={request.requestId} className="p-3 bg-background rounded-lg">
                <p className="text-sm font-medium mb-1">{request.description}</p>
                <p className="text-xs text-text-secondary mb-1">
                  Unit {request.unit?.unitNumber} • {request.tenant?.name}
                </p>
                <p className="text-xs text-green-600">
                  Completed {new Date(request.updatedAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="New Maintenance Request">
        <form onSubmit={handleAddRequest} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Unit</label>
            <select
              value={newRequest.unitId}
              onChange={(e) => setNewRequest(prev => ({ ...prev, unitId: e.target.value }))}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              required
            >
              <option value="">Select Unit</option>
              {units.map(unit => (
                <option key={unit.unitId} value={unit.unitId}>
                  Unit {unit.unitNumber}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Reported By</label>
            <select
              value={newRequest.reportedByTenantId}
              onChange={(e) => setNewRequest(prev => ({ ...prev, reportedByTenantId: e.target.value }))}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              required
            >
              <option value="">Select Tenant</option>
              {tenants.map(tenant => (
                <option key={tenant.tenantId} value={tenant.tenantId}>
                  {tenant.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Priority</label>
            <select
              value={newRequest.priority}
              onChange={(e) => setNewRequest(prev => ({ ...prev, priority: e.target.value }))}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              value={newRequest.description}
              onChange={(e) => setNewRequest(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
              rows={4}
              placeholder="Describe the maintenance issue..."
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="secondary" onClick={() => setShowAddModal(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Create Request
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}