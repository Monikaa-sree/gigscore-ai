export default function CreditProfile({ data }) {
  const metrics = [
    {
      title: 'Income Stability',
      score: data.factors?.regularity || 0,
      description: 'How consistent your income is',
      icon: '📊'
    },
    {
      title: 'Income Growth',
      score: data.factors?.trend || 0,
      description: 'Month-over-month income trend',
      icon: '📈'
    },
    {
      title: 'Cash Flow Health',
      score: Math.min(100, (1 - Math.min(data.total_expense / data.total_income, 1)) * 100),
      description: 'Expense to income ratio',
      icon: '💪'
    },
    {
      title: 'Transaction Activity',
      score: data.factors?.volume || 0,
      description: 'Your transaction frequency',
      icon: '🔄'
    }
  ]

  const getScoreColor = (score) => {
    if (score >= 80) return { color: '#00cc66', label: 'Excellent' }
    if (score >= 60) return { color: '#00ccff', label: 'Good' }
    if (score >= 40) return { color: '#c9a84c', label: 'Fair' }
    return { color: '#ff4444', label: 'Needs Work' }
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
          💳 Credit Profile
        </h2>
        <p style={{ color: '#888', fontSize: '0.9rem' }}>
          Detailed breakdown of your creditworthiness indicators
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px'
      }}>
        {metrics.map((metric, i) => {
          const { color, label } = getScoreColor(metric.score)
          const percentage = Math.min(metric.score, 100)

          return (
            <div
              key={i}
              style={{
                background: '#0d0d0d',
                border: `1px solid ${color}33`,
                borderRadius: '12px',
                padding: '20px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = color
                e.currentTarget.style.boxShadow = `0 0 15px ${color}22`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = `${color}33`
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <span style={{ fontSize: '1.3rem' }}>{metric.icon}</span>
                <h3 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700 }}>{metric.title}</h3>
              </div>
              <p style={{ color: '#666', fontSize: '0.8rem', marginBottom: '14px' }}>{metric.description}</p>

              <div style={{ marginBottom: '12px' }}>
                <div style={{
                  height: '6px',
                  background: '#1a1a1a',
                  borderRadius: '3px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    height: '100%',
                    width: `${percentage}%`,
                    background: `linear-gradient(90deg, ${color}88, ${color})`,
                    borderRadius: '3px',
                    transition: 'width 1s ease'
                  }} />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: color, fontWeight: 800, fontSize: '1.1rem' }}>
                  {metric.score.toFixed(0)}
                </span>
                <span style={{ color: color, fontSize: '0.75rem', fontWeight: 700 }}>
                  {label}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
