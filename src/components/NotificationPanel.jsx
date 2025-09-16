import React, { useState } from 'react'
import { Bell, Archive, Filter, AlertTriangle, TrendingUp, Clock, Target } from 'lucide-react'
import NotificationCard from './NotificationCard'

const NotificationPanel = ({ notifications, onClearAll }) => {
  const [filter, setFilter] = useState('all')
  
  const filterOptions = [
    { value: 'all', label: 'All Alerts', icon: Bell },
    { value: 'overtrading', label: 'Overtrading', icon: AlertTriangle },
    { value: 'optimal-hours', label: 'Optimal Hours', icon: Clock },
    { value: 'pattern', label: 'Patterns', icon: Target },
    { value: 'performance', label: 'Performance', icon: TrendingUp }
  ]

  const filteredNotifications = filter === 'all' 
    ? notifications 
    : notifications.filter(n => n.type === filter)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold">Notifications</h2>
          <p className="text-text-secondary">
            {notifications.length} total alerts • {notifications.filter(n => n.status === 'unread').length} unread
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={onClearAll}
            className="flex items-center space-x-2 px-4 py-2 bg-surface hover:bg-opacity-80 rounded-lg transition-colors"
          >
            <Archive size={16} />
            <span>Clear All</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {filterOptions.map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              filter === value
                ? 'bg-primary text-white'
                : 'bg-surface hover:bg-opacity-80 text-text-secondary'
            }`}
          >
            <Icon size={16} />
            <span>{label}</span>
            {value !== 'all' && (
              <span className="bg-bg bg-opacity-30 text-xs px-2 py-0.5 rounded-full">
                {notifications.filter(n => n.type === value).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => (
            <NotificationCard 
              key={notification.id} 
              notification={notification}
              compact={false}
            />
          ))
        ) : (
          <div className="bg-surface rounded-xl p-12 text-center">
            <Bell size={48} className="mx-auto mb-4 text-text-secondary opacity-50" />
            <h3 className="text-lg font-semibold mb-2">No notifications</h3>
            <p className="text-text-secondary">
              {filter === 'all' 
                ? "You're all caught up! Your AI coach will notify you of important trading insights."
                : `No ${filter} alerts at the moment.`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default NotificationPanel