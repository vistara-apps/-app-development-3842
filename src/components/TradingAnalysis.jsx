import React, { useState } from 'react'
import { BarChart3, TrendingUp, TrendingDown, Target, Clock, AlertTriangle, Calendar } from 'lucide-react'
import TradingChart from './TradingChart'
import { SkeletonChart, SkeletonCard } from './SkeletonLoader'

const TradingAnalysis = ({ user, tradingData, isLoading = false }) => {
  const [timeframe, setTimeframe] = useState('7d')
  
  const timeframes = [
    { value: '24h', label: '24H' },
    { value: '7d', label: '7D' },
    { value: '30d', label: '30D' },
    { value: '90d', label: '90D' }
  ]

  const patterns = [
    {
      name: 'Revenge Trading',
      frequency: 3,
      lastOccurrence: '2 days ago',
      impact: 'Negative',
      description: 'Trading aggressively after losses to recover quickly'
    },
    {
      name: 'FOMO Entries',
      frequency: 7,
      lastOccurrence: '1 day ago', 
      impact: 'Negative',
      description: 'Entering trades due to fear of missing out'
    },
    {
      name: 'Profit Taking',
      frequency: 12,
      lastOccurrence: '6 hours ago',
      impact: 'Positive',
      description: 'Taking profits at predetermined levels'
    }
  ]

  const tradingHours = [
    { hour: '9-10 AM', profitability: 85, volume: 'High', status: 'Optimal' },
    { hour: '10-11 AM', profitability: 72, volume: 'Medium', status: 'Good' },
    { hour: '2-3 PM', profitability: 91, volume: 'High', status: 'Optimal' },
    { hour: '3-4 PM', profitability: 78, volume: 'High', status: 'Good' },
    { hour: '8-9 PM', profitability: 45, volume: 'Low', status: 'Avoid' },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0 animate-slide-up">
        <div>
          <h2 className="text-2xl font-bold">Trading Analysis</h2>
          <p className="text-text-secondary">Deep insights into your trading performance and patterns</p>
        </div>
        
        <div className="flex items-center space-x-2 flex-wrap gap-2">
          {timeframes.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setTimeframe(value)}
              className={`px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 ${
                timeframe === value
                  ? 'bg-primary text-white shadow-glow'
                  : 'bg-surface hover:bg-opacity-80 text-text-secondary hover:text-text-primary'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {isLoading ? (
          <SkeletonChart />
        ) : (
          <div className="bg-surface rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 animate-slide-up">
            <h3 className="text-lg font-semibold mb-4">Performance Metrics</h3>
            {tradingData && <TradingChart data={tradingData.chartData} />}
          </div>
        )}

        <div className="space-y-4">
          {isLoading ? (
            <SkeletonCard />
          ) : (
            <div className="bg-surface rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 animate-slide-up">
              <h3 className="text-lg font-semibold mb-4">Key Statistics</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center group cursor-pointer">
                  <span className="text-text-secondary group-hover:text-text-primary transition-colors duration-300">Total Trades</span>
                  <span className="font-semibold group-hover:scale-105 transition-transform duration-300">{tradingData?.totalTrades || 0}</span>
                </div>
                <div className="flex justify-between items-center group cursor-pointer">
                  <span className="text-text-secondary group-hover:text-text-primary transition-colors duration-300">Win Rate</span>
                  <span className="font-semibold text-accent group-hover:scale-105 transition-transform duration-300">{tradingData?.winRate || 0}%</span>
                </div>
                <div className="flex justify-between items-center group cursor-pointer">
                  <span className="text-text-secondary group-hover:text-text-primary transition-colors duration-300">Avg. Trade Size</span>
                  <span className="font-semibold group-hover:scale-105 transition-transform duration-300">${tradingData?.avgTradeSize || 0}</span>
                </div>
                <div className="flex justify-between items-center group cursor-pointer">
                  <span className="text-text-secondary group-hover:text-text-primary transition-colors duration-300">Best Day</span>
                  <span className="font-semibold text-accent group-hover:scale-105 transition-transform duration-300">+${tradingData?.bestDay || 0}</span>
                </div>
                <div className="flex justify-between items-center group cursor-pointer">
                  <span className="text-text-secondary group-hover:text-text-primary transition-colors duration-300">Worst Day</span>
                  <span className="font-semibold text-red-400 group-hover:scale-105 transition-transform duration-300">-${tradingData?.worstDay || 0}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Trading Patterns */}
      <div className="bg-surface rounded-xl p-6 shadow-card">
        <div className="flex items-center space-x-2 mb-6">
          <Target className="text-primary" size={24} />
          <h3 className="text-lg font-semibold">Identified Patterns</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {patterns.map((pattern, index) => (
            <div key={index} className="p-4 bg-bg rounded-lg border border-surface">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium">{pattern.name}</h4>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  pattern.impact === 'Positive' 
                    ? 'bg-accent/20 text-accent' 
                    : 'bg-red-500/20 text-red-400'
                }`}>
                  {pattern.impact}
                </span>
              </div>
              <p className="text-sm text-text-secondary mb-3">{pattern.description}</p>
              <div className="space-y-1 text-xs text-text-secondary">
                <div>Frequency: {pattern.frequency} times</div>
                <div>Last: {pattern.lastOccurrence}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Optimal Trading Hours */}
      <div className="bg-surface rounded-xl p-6 shadow-card">
        <div className="flex items-center space-x-2 mb-6">
          <Clock className="text-primary" size={24} />
          <h3 className="text-lg font-semibold">Optimal Trading Hours</h3>
        </div>
        
        <div className="space-y-3">
          {tradingHours.map((hour, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-bg rounded-lg">
              <div className="flex items-center space-x-4">
                <span className="font-medium w-20">{hour.hour}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-current opacity-60"></div>
                  <span className="text-sm text-text-secondary">{hour.volume} Volume</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-sm font-medium">{hour.profitability}% Success</div>
                  <div className={`text-xs ${
                    hour.status === 'Optimal' ? 'text-accent' :
                    hour.status === 'Good' ? 'text-primary' : 'text-red-400'
                  }`}>
                    {hour.status}
                  </div>
                </div>
                
                <div className={`w-3 h-3 rounded-full ${
                  hour.status === 'Optimal' ? 'bg-accent' :
                  hour.status === 'Good' ? 'bg-primary' : 'bg-red-400'
                }`}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="bg-gradient-to-br from-surface to-bg border border-accent/20 rounded-xl p-6">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">AI</span>
          </div>
          <div className="flex-1">
            <h4 className="font-semibold mb-3">AI Recommendations</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sm text-text-secondary">
                  Focus your trading between 2-4 PM EST when your success rate is highest (91%)
                </p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sm text-text-secondary">
                  Reduce FOMO entries by setting alerts instead of watching charts constantly
                </p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sm text-text-secondary">
                  Avoid revenge trading by taking a 30-minute break after any losing trade
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TradingAnalysis