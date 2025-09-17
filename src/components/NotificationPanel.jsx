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
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0 animate-slide-up">
        <div>
          <h2 className="text-2xl font-bold">Notifications</h2>
          <p className="text-text-secondary">
            {notifications.length} total alerts • {notifications.filter(n => n.status === 'unread').length} unread
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={onClearAll}
            aria-label="Clear all notifications"
            disabled={notifications.length === 0}
            className="flex items-center space-x-2 px-4 py-2 bg-surface hover:bg-opacity-80 hover:scale-105 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-bg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <Archive size={16} aria-hidden="true" />
            <span>Clear All</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 animate-slide-up" role="tablist" aria-label="Notification filters">
        {filterOptions.map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            role="tab"
            aria-selected={filter === value}
            aria-label={`Filter by ${label}`}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-bg ${
              filter === value
                ? 'bg-primary text-white shadow-glow'
                : 'bg-surface hover:bg-opacity-80 text-text-secondary hover:text-text-primary'
            }`}
          >
            <Icon size={16} aria-hidden="true" />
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
      <div className="space-y-4" role="region" aria-label="Notifications list">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification, index) => (
            <div key={notification.id} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
              <NotificationCard 
                notification={notification}
                compact={false}
              />
            </div>
          ))
        ) : (
          <div className="bg-surface rounded-xl p-12 text-center animate-fade-in">
            <div className="animate-pulse-glow">
              <Bell size={48} className="mx-auto mb-4 text-text-secondary opacity-50" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No notifications</h3>
            <p className="text-text-secondary max-w-md mx-auto">
              {filter === 'all' 
                ? "You're all caught up! Your AI coach will notify you of important trading insights when market conditions change."
                : `No ${filterOptions.find(f => f.value === filter)?.label.toLowerCase()} alerts at the moment. Your AI coach is actively monitoring for relevant patterns.`
              }
            </p>
            {filter === 'all' && (
              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center items-center">
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                  <span>AI monitoring active</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <Clock size={14} />
                  <span>Next check in 30 seconds</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default NotificationPanel