import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

const StatsCard = ({ title, value, change, isPositive, icon: Icon }) => {
  return (
    <div 
      className="bg-surface rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 cursor-pointer group animate-scale-in focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-bg" 
      tabIndex={0}
      role="button"
      aria-label={`${title}: ${value}, change: ${change}`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2 rounded-lg transition-all duration-300 group-hover:scale-110 ${isPositive ? 'bg-accent/20 group-hover:bg-accent/30' : 'bg-red-500/20 group-hover:bg-red-500/30'}`}>
          <Icon size={20} className={`transition-colors duration-300 ${isPositive ? 'text-accent' : 'text-red-400'}`} aria-hidden="true" />
        </div>
        <div className={`flex items-center space-x-1 text-sm transition-all duration-300 ${isPositive ? 'text-accent' : 'text-red-400'}`}>
          {isPositive ? (
            <TrendingUp size={16} className="group-hover:scale-110 transition-transform duration-300" aria-hidden="true" />
          ) : (
            <TrendingDown size={16} className="group-hover:scale-110 transition-transform duration-300" aria-hidden="true" />
          )}
          <span className="font-medium">{change}</span>
        </div>
      </div>
      
      <div>
        <h3 className="text-text-secondary text-sm mb-1 transition-colors duration-300 group-hover:text-text-primary">{title}</h3>
        <p className="text-2xl font-bold transition-transform duration-300 group-hover:scale-105">{value}</p>
      </div>
    </div>
  )
}

export default StatsCard