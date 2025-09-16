import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

const StatsCard = ({ title, value, change, isPositive, icon: Icon }) => {
  return (
    <div className="bg-surface rounded-xl p-6 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2 rounded-lg ${isPositive ? 'bg-accent/20' : 'bg-red-500/20'}`}>
          <Icon size={20} className={isPositive ? 'text-accent' : 'text-red-400'} />
        </div>
        <div className={`flex items-center space-x-1 text-sm ${isPositive ? 'text-accent' : 'text-red-400'}`}>
          {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span>{change}</span>
        </div>
      </div>
      
      <div>
        <h3 className="text-text-secondary text-sm mb-1">{title}</h3>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  )
}

export default StatsCard