import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { User, Bell, CreditCard, Shield, Moon, Sun } from 'lucide-react'
import { Card } from './ui/Card'
import { Button } from './ui/Button'

export function SettingsView() {
  const { user } = useAuth()
  const [darkMode, setDarkMode] = useState(true)
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    maintenance: true,
    renewals: true
  })

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle('dark')
  }

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-text-secondary mt-1">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Settings */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <User size={20} className="text-primary" />
            <h3 className="text-lg font-semibold">Profile</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <input
                type="text"
                defaultValue={user?.name}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                defaultValue={user?.email}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Phone</label>
              <input
                type="tel"
                placeholder="555-0123"
                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
            </div>
            
            <Button className="w-full">Save Changes</Button>
          </div>
        </Card>

        {/* Notification Settings */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <Bell size={20} className="text-primary" />
            <h3 className="text-lg font-semibold">Notifications</h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Email Notifications</p>
                <p className="text-sm text-text-secondary">Receive updates via email</p>
              </div>
              <button
                onClick={() => handleNotificationChange('email')}
                className={`w-12 h-6 rounded-full transition-colors ${
                  notifications.email ? 'bg-primary' : 'bg-border'
                }`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  notifications.email ? 'translate-x-6' : 'translate-x-0.5'
                }`} />
              </button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">SMS Notifications</p>
                <p className="text-sm text-text-secondary">Receive urgent updates via SMS</p>
              </div>
              <button
                onClick={() => handleNotificationChange('sms')}
                className={`w-12 h-6 rounded-full transition-colors ${
                  notifications.sms ? 'bg-primary' : 'bg-border'
                }`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  notifications.sms ? 'translate-x-6' : 'translate-x-0.5'
                }`} />
              </button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Maintenance Alerts</p>
                <p className="text-sm text-text-secondary">Get notified of new requests</p>
              </div>
              <button
                onClick={() => handleNotificationChange('maintenance')}
                className={`w-12 h-6 rounded-full transition-colors ${
                  notifications.maintenance ? 'bg-primary' : 'bg-border'
                }`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  notifications.maintenance ? 'translate-x-6' : 'translate-x-0.5'
                }`} />
              </button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Lease Renewals</p>
                <p className="text-sm text-text-secondary">Reminders for upcoming renewals</p>
              </div>
              <button
                onClick={() => handleNotificationChange('renewals')}
                className={`w-12 h-6 rounded-full transition-colors ${
                  notifications.renewals ? 'bg-primary' : 'bg-border'
                }`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  notifications.renewals ? 'translate-x-6' : 'translate-x-0.5'
                }`} />
              </button>
            </div>
          </div>
        </Card>

        {/* Subscription */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <CreditCard size={20} className="text-primary" />
            <h3 className="text-lg font-semibold">Subscription</h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-background rounded-lg">
              <div>
                <p className="font-medium">Current Plan</p>
                <p className="text-sm text-text-secondary">
                  {user?.subscriptionTier === 'pro' ? 'Pro Plan' : 'Free Plan'}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                user?.subscriptionTier === 'pro' 
                  ? 'bg-accent/10 text-accent' 
                  : 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
              }`}>
                {user?.subscriptionTier === 'pro' ? '⭐ Pro' : '🆓 Free'}
              </span>
            </div>
            
            {user?.subscriptionTier !== 'pro' && (
              <div className="p-4 bg-primary/10 rounded-lg">
                <p className="font-medium text-primary mb-2">Upgrade to Pro</p>
                <p className="text-sm text-text-secondary mb-3">
                  Get unlimited properties, advanced analytics, and priority support
                </p>
                <Button size="sm">Upgrade Now</Button>
              </div>
            )}
          </div>
        </Card>

        {/* Appearance */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="text-primary">
              {darkMode ? <Moon size={20} /> : <Sun size={20} />}
            </div>
            <h3 className="text-lg font-semibold">Appearance</h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Dark Mode</p>
                <p className="text-sm text-text-secondary">Toggle dark/light theme</p>
              </div>
              <button
                onClick={toggleDarkMode}
                className={`w-12 h-6 rounded-full transition-colors ${
                  darkMode ? 'bg-primary' : 'bg-border'
                }`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  darkMode ? 'translate-x-6' : 'translate-x-0.5'
                }`} />
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}