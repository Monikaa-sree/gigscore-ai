import { useEffect, useState } from 'react'

const BAND_COLORS = {
  EXCELLENT: '#00ccff', GOOD: '#00cc66',
  AVERAGE: '#c9a84c', FAIR: '#ff8c42', POOR: '#ff4444'
}

export default function ScoreCard({ data }) {
  const [displayed, setDisplayed] = useState(0)
  const target = data.gigscore
  const color = BAND_COLORS[data.band] || '#c9a84c'

  useEffect(() => {
    let start = 300
    const step = Math.ceil((target - start) / 60)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setDisplayed(target); clearInterval(timer) }
      else setDisplayed(start)
    }, 20)
    return () => clearInterval(timer)
  }, [target])

  const pct = ((target - 300) / 550) * 100

  return (
    <div style={{
      background: '#111', border: `2px solid ${color}`,
      borderRadius: '16px', padding: '32px', textAlign: 'center'
    }}>
      {/* Score Number */}
      <div style={{ fontSize: '5rem', fontWeight: 900, color, lineHeight: 1, transition: 'color 0.3s' }}>
        {displayed}
      </div>
      <div style={{ color: '#888', fontSize: '1rem', marginTop: '4px' }}>out of 850</div>

      {/* Progress Bar */}
      <div style={{
        margin: '20px auto', height: '10px', background: '#222',
        borderRadius: '5px', overflow: 'hidden', maxWidth: '280px'
      }}>
        <div style={{
          height: '100%', width: `${pct}%`,
          background: `linear-gradient(90deg, #333, ${color})`,
          borderRadius: '5px', transition: 'width 1.5s ease'
        }} />
      </div>

      {/* Band Badge */}
      <div style={{
        display: 'inline-block', padding: '8px 28px',
        background: `${color}22`, border: `2px solid ${color}`,
        borderRadius: '30px', color, fontWeight: 800,
        fontSize: '1.1rem', letterSpacing: '2px', marginTop: '4px'
      }}>
        {data.band}
      </div>

      {/* Loan Info */}
      <div style={{
        display: 'flex', gap: '16px', justifyContent: 'center',
        marginTop: '20px', flexWrap: 'wrap'
      }}>
        <div style={{ background: '#0d1a0d', border: '1px solid #00cc6644', borderRadius: '10px', padding: '12px 20px' }}>
          <div style={{ color: '#888', fontSize: '0.75rem' }}>LOAN ELIGIBILITY</div>
          <div style={{ color: '#00cc66', fontWeight: 800, fontSize: '1.2rem', marginTop: '4px' }}>
            {data.loan_eligibility}
          </div>
        </div>
        <div style={{ background: '#1a1a00', border: '1px solid #c9a84c44', borderRadius: '10px', padding: '12px 20px' }}>
          <div style={{ color: '#888', fontSize: '0.75rem' }}>INTEREST RATE</div>
          <div style={{ color: '#c9a84c', fontWeight: 800, fontSize: '1.2rem', marginTop: '4px' }}>
            {data.interest_rate}
          </div>
        </div>
        <div style={{ background: '#001a1a', border: '1px solid #00ccff44', borderRadius: '10px', padding: '12px 20px' }}>
          <div style={{ color: '#888', fontSize: '0.75rem' }}>AVG MONTHLY INCOME</div>
          <div style={{ color: '#00ccff', fontWeight: 800, fontSize: '1.2rem', marginTop: '4px' }}>
            Rs. {Number(data.avg_income).toLocaleString('en-IN')}
          </div>
        </div>
      </div>
    </div>
  )
}
