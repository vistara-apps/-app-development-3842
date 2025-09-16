export const generateMockData = () => {
  // Generate chart data for the last 30 days
  const chartData = []
  let baseValue = 10000
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    
    // Add some realistic volatility
    const change = (Math.random() - 0.5) * 500
    baseValue += change
    
    chartData.push({
      time: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      value: Math.round(baseValue)
    })
  }

  return {
    totalPnL: Math.round(baseValue - 10000),
    winRate: Math.round(60 + Math.random() * 20), // 60-80%
    tradesToday: Math.floor(3 + Math.random() * 8), // 3-10 trades
    totalTrades: Math.floor(100 + Math.random() * 200), // 100-300 trades
    avgTradeSize: Math.round(500 + Math.random() * 1000), // $500-1500
    bestDay: Math.round(200 + Math.random() * 500), // $200-700
    worstDay: Math.round(150 + Math.random() * 300), // $150-450
    chartData
  }
}

export const generateMockNotifications = () => {
  const notifications = []
  const types = ['overtrading', 'optimal-hours', 'pattern', 'performance']
  const messages = {
    'overtrading': [
      'Hold on! You\'ve made 5 trades in the last hour. Consider taking a break.',
      'Trading frequency alert: 8 trades today exceeds your daily limit.',
      'Overtrading detected. Your win rate drops after 6 consecutive trades.'
    ],
    'optimal-hours': [
      'Optimal trading window detected for BTC/USD. High volatility expected.',
      'Market conditions favorable for ETH trading in the next 2 hours.',
      'Low volatility period ahead. Consider reducing position sizes.'
    ],
    'pattern': [
      'Revenge trading pattern detected. Review your recent losses before next trade.',
      'FOMO entry pattern identified. Wait for confirmation signals.',
      'Profit-taking pattern successful. Consider applying to current positions.'
    ],
    'performance': [
      'Your win rate improved by 12% this week. Great progress!',
      'Risk management has improved significantly this month.',
      'Weekly performance review: 8% portfolio growth achieved.'
    ]
  }

  // Generate 5-10 notifications
  const count = 5 + Math.floor(Math.random() * 6)
  
  for (let i = 0; i < count; i++) {
    const type = types[Math.floor(Math.random() * types.length)]
    const typeMessages = messages[type]
    const message = typeMessages[Math.floor(Math.random() * typeMessages.length)]
    
    const timestamp = new Date()
    timestamp.setHours(timestamp.getHours() - Math.floor(Math.random() * 24))
    
    notifications.push({
      id: Date.now() + i,
      type,
      message,
      timestamp,
      status: Math.random() > 0.3 ? 'unread' : 'read'
    })
  }

  return notifications.sort((a, b) => b.timestamp - a.timestamp)
}