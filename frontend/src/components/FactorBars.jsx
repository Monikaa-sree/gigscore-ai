const FACTORS = [
  { key: 'regularity', label: 'Income Regularity', weight: '30%', icon: '📅' },
  { key: 'income',     label: 'Average Monthly Income', weight: '25%', icon: '💰' },
  { key: 'expense',    label: 'Expense-to-Income Ratio', weight: '20%', icon: '📊' },
  { key: 'trend',      label: 'Income Growth Trend', weight: '15%', icon: '📈' },
  { key: 'volume',     label: 'Transaction Volume', weight: '10%', icon: '🔄' },
]

function getColor(score) {
  if (score >= 80) return '#00cc66'
  if (score >= 60) return '#c9a84c'
  if (score >= 40) return '#ff8c42'
  return '#ff4444'
}

function getRating(score) {
  if (score >= 80) return 'Excellent'
  if (score >= 60) return 'Good'
  if (score >= 40) return 'Average'
  return 'Needs Improvement'
}

export default function FactorBars({ factors }) {
  return (
    <div style={{ background: '#111', borderRadius: '12px', padding: '24px', border: '1px solid #222' }}>
      <p style={{ color: '#c9a84c', fontWeight: 700, marginBottom: '20px', fontSize: '1rem' }}>
        GigScore Factor Breakdown
      </p>
      {FACTORS.map(f => {
        const score = factors[f.key] || 0
        const color = getColor(score)
        return (
          <div key={f.key} style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '1.1rem' }}>{f.icon}</span>
                <span style={{ color: '#ccc', fontSize: '0.88rem', fontWeight: 600 }}>{f.label}</span>
                <span style={{ color: '#555', fontSize: '0.75rem' }}>({f.weight})</span>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <span style={{ color, fontWeight: 700, fontSize: '0.85rem' }}>{getRating(score)}</span>
                <span style={{ color, fontWeight: 800, minWidth: '40px', textAlign: 'right' }}>
                  {score.toFixed(0)}/100
                </span>
              </div>
            </div>
            <div style={{ height: '8px', background: '#1a1a1a', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{
                height: '100%',
                width: `${score}%`,
                background: `linear-gradient(90deg, ${color}88, ${color})`,
                borderRadius: '4px',
                transition: 'width 1s ease'
              }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
