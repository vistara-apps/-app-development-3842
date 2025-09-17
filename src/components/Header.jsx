import React from 'react'
import { Bell, BarChart3, Settings, Crown } from 'lucide-react'

const Header = ({ user, activeView, onViewChange, onUpgrade }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'notifications', label: 'Alerts', icon: Bell },
    { id: 'analysis', label: 'Analysis', icon: BarChart3 },
  ]

  return (
    <header className="bg-surface border-b border-surface backdrop-blur-sm sticky top-0 z-40 animate-slide-down">
      <div className="w-full px-4 max-w-6xl mx-auto">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 group cursor-pointer">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <h1 className="text-xl font-bold transition-colors duration-300 group-hover:text-accent">AlphaFlow AI</h1>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6" role="navigation" aria-label="Main navigation">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => onViewChange(id)}
                aria-pressed={activeView === id}
                aria-label={`Navigate to ${label}`}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-bg ${
                  activeView === id
                    ? 'bg-primary text-white shadow-glow'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface hover:shadow-card'
                }`}
              >
                <Icon size={20} className="transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            {user?.subscriptionTier === 'free' && (
              <button
                onClick={onUpgrade}
                aria-label="Upgrade to premium plan"
                className="flex items-center space-x-2 bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-lg hover:opacity-90 hover:scale-105 transition-all duration-300 shadow-glow focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-bg"
              >
                <Crown size={16} className="animate-pulse" aria-hidden="true" />
                <span className="hidden sm:inline font-medium">Upgrade</span>
              </button>
            )}
            
            <div className="flex items-center space-x-2 group cursor-pointer">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow">
                <span className="text-white text-sm font-medium">
                  {user?.farcasterId?.[0]?.toUpperCase() || 'U'}
                </span>
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium transition-colors duration-300 group-hover:text-accent">{user?.farcasterId || 'User'}</p>
                <p className="text-xs text-text-secondary capitalize">{user?.subscriptionTier || 'Free'} Plan</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-surface">
          <nav className="flex justify-around py-2" role="navigation" aria-label="Mobile navigation">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => onViewChange(id)}
                aria-pressed={activeView === id}
                aria-label={`Navigate to ${label}`}
                className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-md transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-bg ${
                  activeView === id
                    ? 'text-primary scale-105'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Icon size={20} className="transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                <span className="text-xs font-medium">{label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header