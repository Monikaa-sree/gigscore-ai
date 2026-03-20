export default function RecommendationPanel({ data }) {
  const recommendations = []

  // Income regularity
  if (data.factors?.regularity < 60) {
    recommendations.push({
      icon: '⚠️',
      title: 'Stabilize Income',
      description: 'Your income is irregular. Try to build more consistent contract work or recurring gigs.',
      priority: 'high',
      color: '#ff4444'
    })
  }

  // Expense ratio
  const expenseRatio = data.total_expense / data.total_income
  if (expenseRatio > 0.8) {
    recommendations.push({
      icon: '💰',
      title: 'Reduce Expenses',
      description: 'Your expense to income ratio is high. Consider cutting non-essential spending.',
      priority: 'high',
      color: '#ff8c42'
    })
  }

  // Income growth
  if (data.factors?.trend < 40) {
    recommendations.push({
      icon: '📈',
      title: 'Increase Income',
      description: 'Your income growth is stagnant. Explore new opportunities or upskill to increase earnings.',
      priority: 'medium',
      color: '#c9a84c'
    })
  }

  // Savings
  if (expenseRatio > 0.7) {
    recommendations.push({
      icon: '🏦',
      title: 'Build Emergency Fund',
      description: 'Aim to save 3-6 months of expenses. Start with small monthly contributions.',
      priority: 'medium',
      color: '#00ccff'
    })
  }

  // Default recommendations
  if (recommendations.length === 0) {
    recommendations.push(
      {
        icon: '✅',
        title: 'Great Financial Health',
        description: 'Your finances are in good shape. Maintain your current spending habits.',
        priority: 'low',
        color: '#00cc66'
      },
      {
        icon: '🎯',
        title: 'Aim for Growth',
        description: 'Consider setting income targets to further improve your GigScore.',
        priority: 'low',
        color: '#a366ff'
      }
    )
  }

  const getPriorityBg = (priority) => {
    switch (priority) {
      case 'high':
        return '#1a0d0d'
      case 'medium':
        return '#1a1a0d'
      default:
        return '#0d1a0d'
    }
  }

  return (
    <div style={{
      background: '#111',
      border: '1px solid #222',
      borderRadius: '16px',
      padding: '28px',
      marginBottom: '24px'
    }} className="fade-in">
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ color: '#c9a84c', fontSize: '1.3rem', fontWeight: 800, marginBottom: '8px' }}>
          🎯 Personalized Recommendations
        </h2>
        <p style={{ color: '#888', fontSize: '0.9rem' }}>
          Tips to improve your financial profile and GigScore
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {recommendations.map((rec, i) => (
          <div
            key={i}
            style={{
              background: getPriorityBg(rec.priority),
              border: `1px solid ${rec.color}44`,
              borderRadius: '12px',
              padding: '16px',
              display: 'flex',
              gap: '14px',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = rec.color
              e.currentTarget.style.boxShadow = `0 0 12px ${rec.color}22`
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = `${rec.color}44`
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            <div style={{ fontSize: '1.5rem', flexShrink: 0 }}>{rec.icon}</div>
            <div style={{ flex: 1 }}>
              <h3 style={{ color: rec.color, fontWeight: 700, marginBottom: '4px' }}>
                {rec.title}
              </h3>
              <p style={{ color: '#888', fontSize: '0.85rem', lineHeight: '1.4' }}>
                {rec.description}
              </p>
            </div>
            {rec.priority === 'high' && (
              <span style={{
                background: '#ff444455',
                color: '#ff4444',
                padding: '4px 10px',
                borderRadius: '4px',
                fontSize: '0.7rem',
                fontWeight: 700,
                whiteSpace: 'nowrap',
                alignSelf: 'flex-start',
                marginTop: '4px'
              }}>
                HIGH
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
