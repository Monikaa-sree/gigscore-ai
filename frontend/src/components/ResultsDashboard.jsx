import ScoreCard from './ScoreCard'
import IncomeChart from './IncomeChart'
import FactorBars from './FactorBars'
import CoachingTips from './CoachingTips'
import TrustBadge from './TrustBadge'
import FinancialSummary from './FinancialSummary'
import CreditProfile from './CreditProfile'
import TransactionInsights from './TransactionInsights'
import TrendAnalysis from './TrendAnalysis'
import RecommendationPanel from './RecommendationPanel'

export default function ResultsDashboard({ data, onReset }) {
  const handleDownload = async () => {
    try {
      const res = await fetch(`http://localhost:8000/download/${data.report_file}`)
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url; a.download = data.report_file; a.click()
      URL.revokeObjectURL(url)
    } catch (e) {
      alert('Could not download report. Make sure backend is running.')
    }
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 16px' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ color: '#c9a84c', fontSize: '2rem', fontWeight: 900 }}>GigScore AI</h1>
          <p style={{ color: '#888', fontSize: '0.9rem', marginTop: '4px' }}>
            Credit Report for <span style={{ color: '#fff', fontWeight: 600 }}>{data.name}</span>
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={handleDownload} style={{
            padding: '10px 22px', background: '#c9a84c', color: '#000',
            border: 'none', borderRadius: '8px', fontWeight: 800,
            cursor: 'pointer', fontSize: '0.9rem'
          }}>
            ⬇ Download Report PDF
          </button>
          <button onClick={onReset} style={{
            padding: '10px 22px', background: '#1a1a1a', color: '#aaa',
            border: '1px solid #333', borderRadius: '8px', fontWeight: 600,
            cursor: 'pointer', fontSize: '0.9rem'
          }}>
            ← Analyse Another
          </button>
        </div>
      </div>

      {/* Primary Score Card */}
      <div style={{ marginBottom: '24px' }} className="fade-in">
        <ScoreCard data={data} />
      </div>

      {/* Fredit Profile */}
      <CreditProfile data={data} />

      {/* Trend Analysis */}
      <TrendAnalysis data={data} />

      {/* Charts */}
      {data.monthly_summary && Object.keys(data.monthly_summary).length > 0 && (
        <div style={{ marginBottom: '24px' }} className="fade-in">
          <IncomeChart
            monthly={data.monthly_summary}
            totalIncome={data.total_income}
            totalExpense={data.total_expense}
          />
        </div>
      )}

      {/* Transaction Insights */}
      <TransactionInsights data={data} />

      {/* Factor Bars */}
      {data.factors && (
        <div style={{ marginBottom: '24px' }} className="fade-in">
          <FactorBars factors={data.factors} />
        </div>
      )}

      {/* Recommendation Panel */}
      <RecommendationPanel data={data} /><div style={{ marginBottom: '24px' }} className="fade-in">
          <FactorBars factors={data.factors} />
        </div>
      )}

      {/* Monthly Table */}
      {data.monthly_summary && Object.keys(data.monthly_summary).length > 0 && (
        <div style={{ background: '#111', borderRadius: '12px', padding: '24px', border: '1px solid #222', marginBottom: '24px' }} className="fade-in">
          <p style={{ color: '#c9a84c', fontWeight: 700, marginBottom: '16px' }}>Monthly Breakdown</p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#1a1a1a' }}>
                  {['Month', 'Income (Rs.)', 'Expense (Rs.)', 'Net (Rs.)', 'Transactions'].map(h => (
                    <th key={h} style={{ padding: '10px 14px', color: '#c9a84c', fontWeight: 700, fontSize: '0.82rem', textAlign: 'left', borderBottom: '1px solid #333' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Object.entries(data.monthly_summary).filter(([m]) => m !== 'Unknown').map(([month, d], i) => (
                  <tr key={month} style={{ background: i % 2 === 0 ? '#0d0d0d' : '#111' }}>
                    <td style={{ padding: '10px 14px', color: '#fff', fontSize: '0.85rem', fontWeight: 600 }}>{month}</td>
                    <td style={{ padding: '10px 14px', color: '#00cc66', fontSize: '0.85rem', fontWeight: 600 }}>
                      {Number(d.income || 0).toLocaleString('en-IN')}
                    </td>
                    <td style={{ padding: '10px 14px', color: '#ff4444', fontSize: '0.85rem' }}>
                      {Number(d.expense || 0).toLocaleString('en-IN')}
                    </td>
                    <td style={{ padding: '10px 14px', color: (d.income - d.expense) >= 0 ? '#00cc66' : '#ff4444', fontSize: '0.85rem', fontWeight: 600 }}>
                      {Number((d.income || 0) - (d.expense || 0)).toLocaleString('en-IN')}
                    </td>
                    <td style={{ padding: '10px 14px', color: '#aaa', fontSize: '0.85rem' }}>{d.txn_count || 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Coaching Tips */}
      {data.tips && data.tips.length > 0 && (
        <div style={{ marginBottom: '24px' }} className="fade-in">
          <CoachingTips tips={data.tips} />
        </div>
      )}

      {/* Trust Badge */}
      <div style={{ marginBottom: '24px' }} className="fade-in">
        <TrustBadge gigscore={data.gigscore} band={data.band} name={data.name} />
      </div>

      {/* Footer */}
      <p style={{ color: '#333', textAlign: 'center', fontSize: '0.78rem', marginTop: '24px' }}>
        Generated by GigScore AI — Alternative Credit Scoring for India's 450 Million Gig Workers
      </p>
    </div>
  )
}
