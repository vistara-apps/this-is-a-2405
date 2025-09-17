import React, { useState, useEffect } from 'react'
import { AppShell } from './components/AppShell'
import { AuthProvider, useAuth } from './context/AuthContext'
import { DataProvider } from './context/DataContext'
import { LoginForm } from './components/LoginForm'
import { Dashboard } from './components/Dashboard'
import { PropertiesView } from './components/PropertiesView'
import { TenantsView } from './components/TenantsView'
import { MaintenanceView } from './components/MaintenanceView'
import { AnalyticsView } from './components/AnalyticsView'
import { ProspectView } from './components/ProspectView'
import { SettingsView } from './components/SettingsView'

function AppContent() {
  const { user } = useAuth()
  const [activeView, setActiveView] = useState('dashboard')

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />
      case 'properties':
        return <PropertiesView />
      case 'tenants':
        return <TenantsView />
      case 'maintenance':
        return <MaintenanceView />
      case 'analytics':
        return <AnalyticsView />
      case 'prospects':
        return <ProspectView />
      case 'settings':
        return <SettingsView />
      default:
        return <Dashboard />
    }
  }

  if (!user) {
    return <LoginForm />
  }

  return (
    <AppShell activeView={activeView} onNavigate={setActiveView}>
      {renderView()}
    </AppShell>
  )
}

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <AppContent />
      </DataProvider>
    </AuthProvider>
  )
}

export default App