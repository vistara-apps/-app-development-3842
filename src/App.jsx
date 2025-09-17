import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import NotificationPanel from './components/NotificationPanel'
import OnboardingFlow from './components/OnboardingFlow'
import SubscriptionModal from './components/SubscriptionModal'
import TradingAnalysis from './components/TradingAnalysis'
import { generateMockData } from './utils/mockData'

function App() {
  const [user, setUser] = useState(null)
  const [showOnboarding, setShowOnboarding] = useState(true)
  const [showSubscription, setShowSubscription] = useState(false)
  const [activeView, setActiveView] = useState('dashboard')
  const [notifications, setNotifications] = useState([])
  const [tradingData, setTradingData] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Initialize mock data when user is connected
    if (user) {
      setIsLoading(true)
      
      // Simulate loading delay for better UX demonstration
      const loadingTimer = setTimeout(() => {
        const mockData = generateMockData()
        setTradingData(mockData)
        setIsLoading(false)
      }, 1500)
      
      // Simulate real-time notifications
      const notificationTimer = setInterval(() => {
        const newNotification = generateRandomNotification()
        setNotifications(prev => [newNotification, ...prev].slice(0, 10))
      }, 30000) // New notification every 30 seconds

      return () => {
        clearInterval(notificationTimer)
        clearTimeout(loadingTimer)
      }
    }
  }, [user])

  const generateRandomNotification = () => {
    const types = ['overtrading', 'optimal-hours', 'pattern', 'performance']
    const messages = {
      'overtrading': 'Hold on! You\'ve made 5 trades in the last hour. Consider taking a break.',
      'optimal-hours': 'Optimal trading window detected for BTC/USD. High volatility expected.',
      'pattern': 'Revenge trading pattern detected. Review your recent losses before next trade.',
      'performance': 'Your win rate improved by 12% this week. Great progress!'
    }
    
    const type = types[Math.floor(Math.random() * types.length)]
    return {
      id: Date.now(),
      type,
      message: messages[type],
      timestamp: new Date(),
      status: 'unread'
    }
  }

  const handleUserConnect = (userData) => {
    setUser(userData)
    setShowOnboarding(false)
  }

  const handleUpgrade = (tier) => {
    setUser(prev => ({ ...prev, subscriptionTier: tier }))
    setShowSubscription(false)
  }

  if (showOnboarding) {
    return (
      <div className="min-h-screen bg-bg">
        <OnboardingFlow onComplete={handleUserConnect} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg text-text-primary animate-fade-in">
      <Header 
        user={user}
        activeView={activeView}
        onViewChange={setActiveView}
        onUpgrade={() => setShowSubscription(true)}
      />
      
      <main className="w-full px-4 max-w-6xl mx-auto py-6">
        {activeView === 'dashboard' && (
          <Dashboard 
            user={user}
            tradingData={tradingData}
            notifications={notifications}
            isLoading={isLoading}
          />
        )}
        
        {activeView === 'notifications' && (
          <NotificationPanel 
            notifications={notifications}
            onClearAll={() => setNotifications([])}
          />
        )}
        
        {activeView === 'analysis' && (
          <TradingAnalysis 
            user={user}
            tradingData={tradingData}
            isLoading={isLoading}
          />
        )}
      </main>

      {showSubscription && (
        <SubscriptionModal 
          currentTier={user?.subscriptionTier}
          onUpgrade={handleUpgrade}
          onClose={() => setShowSubscription(false)}
        />
      )}
    </div>
  )
}

export default App