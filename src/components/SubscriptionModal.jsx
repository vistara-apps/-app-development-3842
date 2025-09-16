import React from 'react'
import { X, Crown, CheckCircle, Zap } from 'lucide-react'

const SubscriptionModal = ({ currentTier, onUpgrade, onClose }) => {
  const plans = [
    {
      tier: 'free',
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        'Basic overtrading alerts',
        '3 alerts per day',
        'Weekly performance insights',
        'Basic pattern detection'
      ],
      buttonText: 'Current Plan',
      disabled: true
    },
    {
      tier: 'pro',
      name: 'Pro',
      price: '$19',
      period: '/month',
      features: [
        'Enhanced AI analysis',
        '20 alerts per day',
        'Pattern identification',
        'Daily insights',
        'Optimal hour notifications',
        'Performance feedback loop'
      ],
      buttonText: 'Upgrade to Pro',
      popular: true
    },
    {
      tier: 'premium',
      name: 'Premium',
      price: '$49',
      period: '/month',
      features: [
        'Real-time optimal hours',
        'Unlimited alerts',
        'Advanced pattern analysis',
        'Personal AI trading coach',
        'Custom strategy development',
        'Priority support',
        'API access'
      ],
      buttonText: 'Upgrade to Premium'
    }
  ]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-bg rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-surface">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Upgrade Your Plan</h2>
              <p className="text-text-secondary">Choose the plan that fits your trading style</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-surface rounded-lg transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.tier}
                className={`relative p-6 rounded-xl border-2 transition-colors ${
                  plan.popular
                    ? 'border-primary bg-primary/5'
                    : currentTier === plan.tier
                    ? 'border-accent bg-accent/5'
                    : 'border-surface bg-surface'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="text-center mb-6">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <h3 className="text-xl font-bold">{plan.name}</h3>
                    {plan.tier === 'premium' && <Crown size={20} className="text-accent" />}
                  </div>
                  <div className="mb-4">
                    <span className="text-3xl font-bold">{plan.price}</span>
                    <span className="text-text-secondary">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <CheckCircle size={16} className="text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => !plan.disabled && onUpgrade(plan.tier)}
                  disabled={plan.disabled || currentTier === plan.tier}
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                    plan.disabled || currentTier === plan.tier
                      ? 'bg-surface text-text-secondary cursor-not-allowed'
                      : plan.popular
                      ? 'bg-primary text-white hover:opacity-90'
                      : 'bg-accent text-white hover:opacity-90'
                  }`}
                >
                  {currentTier === plan.tier ? 'Current Plan' : plan.buttonText}
                </button>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 bg-surface rounded-lg">
            <div className="flex items-start space-x-3">
              <Zap size={20} className="text-accent mt-0.5" />
              <div>
                <h4 className="font-semibold mb-1">Why upgrade?</h4>
                <p className="text-sm text-text-secondary">
                  Our AI has helped traders reduce losses by 35% and increase win rates by 28% on average. 
                  Advanced plans provide more personalized insights and real-time market analysis.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionModal