import React from 'react'
import { AlertTriangle, TrendingUp, Clock, Target, Bell } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

const NotificationCard = ({ notification, compact = false }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'overtrading':
        return AlertTriangle
      case 'optimal-hours':
        return Clock
      case 'pattern':
        return Target
      case 'performance':
        return TrendingUp
      default:
        return Bell
    }
  }

  const getColor = (type) => {
    switch (type) {
      case 'overtrading':
        return 'text-orange-500'
      case 'optimal-hours':
        return 'text-accent'
      case 'pattern':
        return 'text-red-400'
      case 'performance':
        return 'text-primary'
      default:
        return 'text-text-secondary'
    }
  }

  const getBgColor = (type) => {
    switch (type) {
      case 'overtrading':
        return 'bg-orange-500/10'
      case 'optimal-hours':
        return 'bg-accent/10'
      case 'pattern':
        return 'bg-red-400/10'
      case 'performance':
        return 'bg-primary/10'
      default:
        return 'bg-surface'
    }
  }

  const Icon = getIcon(notification.type)
  const iconColor = getColor(notification.type)
  const bgColor = getBgColor(notification.type)

  if (compact) {
    return (
      <div className={`p-3 rounded-lg ${bgColor} border border-surface`}>
        <div className="flex items-start space-x-3">
          <Icon size={16} className={`${iconColor} mt-0.5 flex-shrink-0`} />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{notification.message}</p>
            <p className="text-xs text-text-secondary mt-1">
              {formatDistanceToNow(notification.timestamp, { addSuffix: true })}
            </p>
          </div>
          {notification.status === 'unread' && (
            <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-1"></div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className={`p-4 rounded-lg ${bgColor} border border-surface hover:border-opacity-60 transition-colors`}>
      <div className="flex items-start space-x-4">
        <div className={`p-2 rounded-lg ${bgColor} ${iconColor}`}>
          <Icon size={20} />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="font-medium mb-1">{notification.message}</p>
              <div className="flex items-center space-x-4 text-sm text-text-secondary">
                <span>{formatDistanceToNow(notification.timestamp, { addSuffix: true })}</span>
                <span className="capitalize">{notification.type.replace('-', ' ')}</span>
              </div>
            </div>
            
            {notification.status === 'unread' && (
              <div className="w-3 h-3 bg-primary rounded-full flex-shrink-0 mt-1"></div>
            )}
          </div>
          
          {notification.type === 'optimal-hours' && (
            <div className="mt-3 p-2 bg-bg rounded border border-accent/20">
              <p className="text-xs text-text-secondary">
                💡 Tip: BTC volatility typically peaks during this window
              </p>
            </div>
          )}
          
          {notification.type === 'overtrading' && (
            <div className="mt-3 p-2 bg-bg rounded border border-orange-500/20">
              <p className="text-xs text-text-secondary">
                ⏸️ Consider taking a 15-minute break to reassess your strategy
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default NotificationCard