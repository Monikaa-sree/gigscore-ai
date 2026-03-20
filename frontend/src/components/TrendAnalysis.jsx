import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement,
  Title, Tooltip, Legend, BarElement
} from 'chart.js'
import { Line, Bar } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend)

export default function TrendAnalysis({ data }) {
  const months = Object.keys(data.monthly_summary).filter(m => m !== 'Unknown')
  const trendData = months.map(month => ({
    month: month.slice(0, 3),
    income: data.monthly_summary[month].income || 0,
    expense: data.monthly_summary[month].expense || 0,
    net: (data.monthly_summary[month].income || 0) - (data.monthly_summary[month].expense || 0),
    transactions: data.monthly_summary[month].txn_count || 0
  }))

  // Calculate trend indicators
  const firstHalf = trendData.slice(0, Math.floor(trendData.length / 2))
  const secondHalf = trendData.slice(Math.floor(trendData.length / 2))
  const avgFirstHalf = firstHalf.reduce((sum, d) => sum + d.income, 0) / firstHalf.length
  const avgSecondHalf = secondHalf.reduce((sum, d) => sum + d.income, 0) / secondHalf.length
  const trendDirection = avgSecondHalf >= avgFirstHalf ? '📈 Upward' : '📉 Downward'
  const trendChange = Math.abs(((avgSecondHalf - avgFirstHalf) / avgFirstHalf) * 100).toFixed(1)

  const lineData = {
    labels: trendData.map(d => d.month),
    datasets: [
      {
        label: 'Income (Rs.)',
        data: trendData.map(d => d.income),
        borderColor: '#00cc66',
        backgroundColor: 'rgba(0, 204, 102, 0.1)',
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 4,
        pointBackgroundColor: '#00cc66',
        borderRadius: 6,
      },
      {
        label: 'Expense (Rs.)',
        data: trendData.map(d => d.expense),
        borderColor: '#ff4444',
        backgroundColor: 'rgba(255, 68, 68, 0.1)',
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 4,
        pointBackgroundColor: '#ff4444',
        borderRadius: 6,
      }
    ]
  }

  const barData = {
    labels: trendData.map(d => d.month),
    datasets: [
      {
        label: 'Net Income (Rs.)',
        data: trendData.map(d => d.net),
        backgroundColor: trendData.map(d => d.net >= 0 ? '#00ccffcc' : '#ff4444cc'),
        borderColor: trendData.map(d => d.net >= 0 ? '#00ccff' : '#ff4444'),
        borderWidth: 1,
        borderRadius: 6,
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: '#aaa', font: { size: 12 } } },
      title: { display: false }
    },
    scales: {
      x: { ticks: { color: '#888' }, grid: { color: '#1a1a1a' } },
      y: { ticks: { color: '#888' }, grid: { color: '#1a1a1a' } }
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
          📊 Trend Analysis
        </h2>
        <p style={{ color: '#888', fontSize: '0.9rem' }}>
          Your income and expense patterns over time
        </p>
      </div>

      {/* Trend Indicators */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <div style={{
          background: '#0d0d0d',
          border: '1px solid #c9a84c44',
          borderRadius: '10px',
          padding: '16px',
          textAlign: 'center'
        }}>
          <p style={{ color: '#888', fontSize: '0.75rem', marginBottom: '4px' }}>TREND DIRECTION</p>
          <p style={{ color: '#c9a84c', fontSize: '1.1rem', fontWeight: 800 }}>{trendDirection}</p>
        </div>
        <div style={{
          background: '#0d0d0d',
          border: '1px solid #00cc6644',
          borderRadius: '10px',
          padding: '16px',
          textAlign: 'center'
        }}>
          <p style={{ color: '#888', fontSize: '0.75rem', marginBottom: '4px' }}>CHANGE RATE</p>
          <p style={{ color: '#00cc66', fontSize: '1.1rem', fontWeight: 800 }}>{trendChange}%</p>
        </div>
        <div style={{
          background: '#0d0d0d',
          border: '1px solid #00ccff44',
          borderRadius: '10px',
          padding: '16px',
          textAlign: 'center'
        }}>
          <p style={{ color: '#888', fontSize: '0.75rem', marginBottom: '4px' }}>DATA POINTS</p>
          <p style={{ color: '#00ccff', fontSize: '1.1rem', fontWeight: 800 }}>{trendData.length} months</p>
        </div>
      </div>

      {/* Income vs Expense Trend */}
      <div style={{ marginBottom: '24px' }}>
        <p style={{ color: '#c9a84c', fontSize: '0.95rem', fontWeight: 700, marginBottom: '12px' }}>
          Income vs Expense Trend
        </p>
        <Line data={lineData} options={chartOptions} />
      </div>

      {/* Net Income Trend */}
      <div>
        <p style={{ color: '#c9a84c', fontSize: '0.95rem', fontWeight: 700, marginBottom: '12px' }}>
          Net Income Trend
        </p>
        <Bar data={barData} options={chartOptions} />
      </div>
    </div>
  )
}
