import React from 'react'
import { TrendingUp, TrendingDown, AlertTriangle, Target, BarChart3, Clock } from 'lucide-react'
import NotificationCard from './NotificationCard'
import TradingChart from './TradingChart'
import StatsCard from './StatsCard'
import { SkeletonStats, SkeletonChart, SkeletonNotification } from './SkeletonLoader'

const Dashboard = ({ user, tradingData, notifications, isLoading = false }) => {
  const recentNotifications = notifications.slice(0, 3)

  const stats = tradingData ? [
    {
      title: 'Win Rate',
      value: `${tradingData.winRate}%`,
      change: '+5.2%',
      isPositive: true,
      icon: Target
    },
    {
      title: 'Total P&L',
      value: `$${tradingData.totalPnL.toLocaleString()}`,
      change: '+$1,234',
      isPositive: tradingData.totalPnL > 0,
      icon: TrendingUp
    },
    {
      title: 'Trades Today',
      value: tradingData.tradesToday,
      change: 'vs 8 yesterday',
      isPositive: tradingData.tradesToday <= 8,
      icon: BarChart3
    },
    {
      title: 'Optimal Hours Left',
      value: '2.5h',
      change: 'BTC/USD peak',
      isPositive: true,
      icon: Clock
    }
  ] : []

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-accent p-6 rounded-xl text-white animate-slide-up shadow-glow" role="banner">
        <h2 className="text-2xl font-bold mb-2">Welcome back, {user?.farcasterId || 'Trader'}!</h2>
        <p className="opacity-90">Your AI trading coach is monitoring the markets and ready to help.</p>
      </div>

      {/* Stats Grid */}
      {isLoading ? (
        <SkeletonStats />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-slide-up" role="region" aria-label="Trading statistics">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trading Chart */}
        <div className="lg:col-span-2">
          {isLoading ? (
            <SkeletonChart />
          ) : (
            <div className="bg-surface rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 animate-slide-up">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Portfolio Performance</h3>
                <div className="flex items-center space-x-2 text-sm">
                  <span className="text-text-secondary">24H</span>
                  <span className="text-accent">+2.4%</span>
                </div>
              </div>
              {tradingData && <TradingChart data={tradingData.chartData} />}
            </div>
          )}
        </div>

        {/* Recent Notifications */}
        <div className="space-y-4">
          <div className="bg-surface rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Alerts</h3>
              <span className="text-xs text-text-secondary">{notifications.length} total</span>
            </div>
            
            <div className="space-y-3">
              {isLoading ? (
                <>
                  <SkeletonNotification />
                  <SkeletonNotification />
                  <SkeletonNotification />
                </>
              ) : recentNotifications.length > 0 ? (
                recentNotifications.map((notification, index) => (
                  <div key={notification.id} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                    <NotificationCard 
                      notification={notification}
                      compact={true}
                    />
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-text-secondary animate-fade-in">
                  <AlertTriangle size={32} className="mx-auto mb-2 opacity-50" />
                  <p>No recent alerts</p>
                  <p className="text-sm">Your AI coach is monitoring...</p>
                </div>
              )}
            </div>
          </div>

          {/* AI Insight Card */}
          <div className="bg-gradient-to-br from-surface to-bg border border-accent/20 rounded-xl p-6 hover:border-accent/40 transition-all duration-300 animate-slide-up animate-pulse-glow">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Today's AI Insight</h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Your trading frequency has decreased by 20% this week. This disciplined approach 
                  has improved your win rate significantly. Consider maintaining this pace.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Items */}
      <div className="bg-surface rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 animate-slide-up">
        <h3 className="text-lg font-semibold mb-4">Recommended Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-bg rounded-lg border border-primary/20 hover:border-primary/40 transition-colors cursor-pointer group">
            <div className="flex items-center space-x-2 mb-2">
              <Clock size={16} className="text-primary group-hover:scale-110 transition-transform" />
              <span className="font-medium">Optimal Trading Window</span>
            </div>
            <p className="text-sm text-text-secondary">Next window: 2:30 PM - 4:00 PM EST</p>
          </div>
          
          <div className="p-4 bg-bg rounded-lg border border-accent/20 hover:border-accent/40 transition-colors cursor-pointer group">
            <div className="flex items-center space-x-2 mb-2">
              <Target size={16} className="text-accent group-hover:scale-110 transition-transform" />
              <span className="font-medium">Strategy Check</span>
            </div>
            <p className="text-sm text-text-secondary">Review your stop-loss levels</p>
          </div>
          
          <div className="p-4 bg-bg rounded-lg border border-orange-500/20 hover:border-orange-500/40 transition-colors cursor-pointer group">
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle size={16} className="text-orange-500 group-hover:scale-110 transition-transform" />
              <span className="font-medium">Risk Alert</span>
            </div>
            <p className="text-sm text-text-secondary">Portfolio concentration too high in BTC</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard