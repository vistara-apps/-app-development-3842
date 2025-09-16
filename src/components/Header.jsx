import React from 'react'
import { Bell, BarChart3, Settings, Crown } from 'lucide-react'

const Header = ({ user, activeView, onViewChange, onUpgrade }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'notifications', label: 'Alerts', icon: Bell },
    { id: 'analysis', label: 'Analysis', icon: BarChart3 },
  ]

  return (
    <header className="bg-surface border-b border-surface">
      <div className="w-full px-4 max-w-6xl mx-auto">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <h1 className="text-xl font-bold">AlphaFlow AI</h1>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => onViewChange(id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                  activeView === id
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                }`}
              >
                <Icon size={20} />
                <span>{label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            {user?.subscriptionTier === 'free' && (
              <button
                onClick={onUpgrade}
                className="flex items-center space-x-2 bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
              >
                <Crown size={16} />
                <span className="hidden sm:inline">Upgrade</span>
              </button>
            )}
            
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">
                  {user?.farcasterId?.[0]?.toUpperCase() || 'U'}
                </span>
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium">{user?.farcasterId || 'User'}</p>
                <p className="text-xs text-text-secondary capitalize">{user?.subscriptionTier || 'Free'} Plan</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-surface">
          <nav className="flex justify-around py-2">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => onViewChange(id)}
                className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-md transition-colors ${
                  activeView === id
                    ? 'text-primary'
                    : 'text-text-secondary'
                }`}
              >
                <Icon size={20} />
                <span className="text-xs">{label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header