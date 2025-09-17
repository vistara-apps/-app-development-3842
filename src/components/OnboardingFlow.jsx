import React, { useState } from 'react'
import { CheckCircle, Smartphone, BarChart3, Bell, Crown } from 'lucide-react'

const OnboardingFlow = ({ onComplete }) => {
  const [step, setStep] = useState(1)
  const [userData, setUserData] = useState({
    farcasterId: '',
    walletAddress: '',
    subscriptionTier: 'free',
    notificationPreferences: {
      overtrading: true,
      optimalHours: true,
      patterns: true,
      performance: true
    },
    tradingStrategyProfile: 'balanced'
  })

  const handleFarcasterConnect = () => {
    // Simulate Farcaster connection
    setUserData(prev => ({
      ...prev,
      farcasterId: 'trader_alpha',
      walletAddress: '0x1234...5678'
    }))
    setStep(2)
  }

  const handleNotificationSetup = (preferences) => {
    setUserData(prev => ({
      ...prev,
      notificationPreferences: preferences
    }))
    setStep(3)
  }

  const handleStrategySelection = (strategy) => {
    setUserData(prev => ({
      ...prev,
      tradingStrategyProfile: strategy
    }))
    setStep(4)
  }

  const handleSubscriptionSelect = (tier) => {
    setUserData(prev => ({
      ...prev,
      subscriptionTier: tier
    }))
    onComplete(userData)
  }

  return (
    <div className="w-full px-4 max-w-lg mx-auto min-h-screen flex items-center justify-center">
      <div className="w-full animate-fade-in">
        {step === 1 && (
          <div className="text-center space-y-6 animate-slide-up">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-xl mx-auto flex items-center justify-center shadow-glow animate-pulse-glow">
              <BarChart3 size={32} className="text-white" />
            </div>
            
            <div className="space-y-4">
              <h1 className="text-3xl font-bold">Welcome to AlphaFlow AI</h1>
              <p className="text-text-secondary text-lg">
                Your AI Trading Coach: Trade Smarter, Not Harder
              </p>
            </div>

            <div className="space-y-4 text-left">
              <div className="flex items-start space-x-3">
                <CheckCircle size={20} className="text-accent mt-0.5" />
                <div>
                  <h3 className="font-semibold">Prevent Overtrading</h3>
                  <p className="text-sm text-text-secondary">Get alerts when you're trading too frequently</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle size={20} className="text-accent mt-0.5" />
                <div>
                  <h3 className="font-semibold">Optimal Trading Hours</h3>
                  <p className="text-sm text-text-secondary">AI identifies the best times to trade</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle size={20} className="text-accent mt-0.5" />
                <div>
                  <h3 className="font-semibold">Pattern Recognition</h3>
                  <p className="text-sm text-text-secondary">Break bad trading habits with AI insights</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleFarcasterConnect}
              className="w-full bg-primary text-white py-3 px-6 rounded-lg hover:opacity-90 hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 shadow-glow font-medium"
            >
              <Smartphone size={20} className="transition-transform duration-300 group-hover:scale-110" />
              <span>Connect Farcaster</span>
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-slide-up">
            <div className="text-center">
              <CheckCircle size={48} className="text-accent mx-auto mb-4 animate-scale-in" />
              <h2 className="text-2xl font-bold">Connected Successfully!</h2>
              <p className="text-text-secondary">Now let's set up your notifications</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Which alerts would you like to receive?</h3>
              
              {[
                { key: 'overtrading', label: 'Overtrading Prevention', desc: 'Alerts when trading too frequently' },
                { key: 'optimalHours', label: 'Optimal Trading Hours', desc: 'Best times to trade notifications' },
                { key: 'patterns', label: 'Pattern Warnings', desc: 'Identify and break bad habits' },
                { key: 'performance', label: 'Performance Insights', desc: 'Weekly trading feedback' }
              ].map(({ key, label, desc }) => (
                <label key={key} className="flex items-start space-x-3 p-3 bg-surface rounded-lg cursor-pointer hover:bg-opacity-80">
                  <input
                    type="checkbox"
                    defaultChecked={userData.notificationPreferences[key]}
                    className="mt-1 text-primary"
                    onChange={(e) => {
                      setUserData(prev => ({
                        ...prev,
                        notificationPreferences: {
                          ...prev.notificationPreferences,
                          [key]: e.target.checked
                        }
                      }))
                    }}
                  />
                  <div>
                    <div className="font-medium">{label}</div>
                    <div className="text-sm text-text-secondary">{desc}</div>
                  </div>
                </label>
              ))}
            </div>

            <button
              onClick={() => handleNotificationSetup(userData.notificationPreferences)}
              className="w-full bg-primary text-white py-3 px-6 rounded-lg hover:opacity-90 transition-opacity"
            >
              Continue
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold">What's your trading style?</h2>
              <p className="text-text-secondary">This helps us personalize your AI coaching</p>
            </div>

            <div className="space-y-3">
              {[
                { key: 'conservative', label: 'Conservative', desc: 'Low risk, steady gains' },
                { key: 'balanced', label: 'Balanced', desc: 'Mix of growth and stability' },
                { key: 'aggressive', label: 'Aggressive', desc: 'High risk, high reward' },
                { key: 'daytrader', label: 'Day Trader', desc: 'Multiple trades per day' }
              ].map(({ key, label, desc }) => (
                <button
                  key={key}
                  onClick={() => handleStrategySelection(key)}
                  className={`w-full p-4 text-left bg-surface rounded-lg hover:bg-opacity-80 transition-colors border-2 ${
                    userData.tradingStrategyProfile === key ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <div className="font-medium">{label}</div>
                  <div className="text-sm text-text-secondary">{desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold">Choose Your Plan</h2>
              <p className="text-text-secondary">Start free, upgrade anytime</p>
            </div>

            <div className="space-y-4">
              {[
                {
                  tier: 'free',
                  name: 'Free',
                  price: '$0',
                  features: ['Basic overtrading alerts', '3 alerts per day', 'Weekly insights']
                },
                {
                  tier: 'pro',
                  name: 'Pro',
                  price: '$19/mo',
                  features: ['Enhanced AI analysis', '20 alerts per day', 'Pattern identification', 'Daily insights']
                },
                {
                  tier: 'premium',
                  name: 'Premium',
                  price: '$49/mo',
                  features: ['Real-time optimal hours', 'Unlimited alerts', 'Advanced patterns', 'Personal AI coach']
                }
              ].map(({ tier, name, price, features }) => (
                <div
                  key={tier}
                  className={`p-4 bg-surface rounded-lg border-2 cursor-pointer hover:bg-opacity-80 transition-colors ${
                    tier === 'pro' ? 'border-primary' : 'border-transparent'
                  }`}
                  onClick={() => handleSubscriptionSelect(tier)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-semibold flex items-center space-x-2">
                        <span>{name}</span>
                        {tier === 'pro' && <Crown size={16} className="text-accent" />}
                      </h3>
                      <p className="text-lg font-bold text-primary">{price}</p>
                    </div>
                  </div>
                  
                  <ul className="space-y-1">
                    {features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-text-secondary flex items-center space-x-2">
                        <CheckCircle size={14} className="text-accent" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default OnboardingFlow