import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { Card } from './Card'

export function StatsCard({ title, value, subtitle, icon: Icon, trend, positive }) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 text-primary rounded-lg">
            <Icon size={20} />
          </div>
          <div>
            <p className="text-sm text-text-secondary">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-sm ${
            positive ? 'text-green-600' : 'text-red-600'
          }`}>
            {positive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            {trend}
          </div>
        )}
      </div>
      {subtitle && (
        <p className="text-sm text-text-secondary mt-2">{subtitle}</p>
      )}
    </Card>
  )
}