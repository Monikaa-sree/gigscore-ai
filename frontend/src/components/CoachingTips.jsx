export default function CoachingTips({ tips }) {
  if (!tips || tips.length === 0) return null
  return (
    <div style={{ background: '#0d1a0d', border: '1px solid #00cc6633', borderRadius: '12px', padding: '24px' }}>
      <p style={{ color: '#00cc66', fontWeight: 700, marginBottom: '16px', fontSize: '1rem' }}>
        🧠 Financial Coaching AI — Personalised Advice
      </p>
      {tips.map((tip, i) => (
        <div key={i} style={{
          display: 'flex', gap: '12px', alignItems: 'flex-start',
          marginBottom: '12px', padding: '12px', background: '#111',
          borderRadius: '8px', border: '1px solid #1a2e1a'
        }}>
          <span style={{
            background: '#00cc6622', color: '#00cc66',
            borderRadius: '50%', width: '24px', height: '24px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 800, fontSize: '0.8rem', flexShrink: 0
          }}>{i + 1}</span>
          <p style={{ color: '#ccc', fontSize: '0.88rem', lineHeight: '1.5' }}>{tip}</p>
        </div>
      ))}
    </div>
  )
}
