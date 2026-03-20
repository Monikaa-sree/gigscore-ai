export default function FinancialSummary({ data }) {
  const cards = [
    {
      label: 'Total Income',
      value: `Rs. ${Number(data.total_income).toLocaleString('en-IN')}`,
      icon: '💰',
      color: '#00cc66',
      bg: '#0d1a0d'
    },
    {
      label: 'Total Expense',
      value: `Rs. ${Number(data.total_expense).toLocaleString('en-IN')}`,
      icon: '💸',
      color: '#ff4444',
      bg: '#1a0d0d'
    },
    {
      label: 'Net Balance',
      value: `Rs. ${Number(data.total_income - data.total_expense).toLocaleString('en-IN')}`,
      icon: '📈',
      color: data.total_income - data.total_expense >= 0 ? '#00ccff' : '#ff8c42',
      bg: '#0d1a1a'
    },
    {
      label: 'Savings Rate',
      value: `${((1 - data.total_expense / data.total_income) * 100).toFixed(1)}%`,
      icon: '🏦',
      color: '#c9a84c',
      bg: '#1a1a0d'
    },
    {
      label: 'Months Analyzed',
      value: `${Object.keys(data.monthly_summary).filter(m => m !== 'Unknown').length}`,
      icon: '📅',
      color: '#a366ff',
      bg: '#140d1a'
    },
    {
      label: 'Avg Monthly Income',
      value: `Rs. ${Number(data.avg_income).toLocaleString('en-IN')}`,
      icon: '📊',
      color: '#00ccff',
      bg: '#0d1a1a'
    }
  ]

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '16px',
      marginBottom: '24px'
    }} className="fade-in">
      {cards.map((card, i) => (
        <div
          key={i}
          style={{
            background: card.bg,
            border: `1px solid ${card.color}44`,
            borderRadius: '12px',
            padding: '20px',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = card.color
            e.currentTarget.style.boxShadow = `0 0 20px ${card.color}22`
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = `${card.color}44`
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <span style={{ fontSize: '1.5rem' }}>{card.icon}</span>
            <span style={{ color: '#888', fontSize: '0.8rem', fontWeight: 600 }}>{card.label}</span>
          </div>
          <div style={{ color: card.color, fontSize: '1.4rem', fontWeight: 800, wordBreak: 'break-word' }}>
            {card.value}
          </div>
        </div>
      ))}
    </div>
  )
}
