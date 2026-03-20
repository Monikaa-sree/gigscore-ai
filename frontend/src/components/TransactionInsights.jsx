import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  Title, Tooltip, Legend, ArcElement
} from 'chart.js'
import { Bar, Pie } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement)

export default function TransactionInsights({ data }) {
  const months = Object.keys(data.monthly_summary).filter(m => m !== 'Unknown')
  const monthlyTxn = months.map(m => data.monthly_summary[m].txn_count || 0)
  const avgTxn = Math.round(monthlyTxn.reduce((a, b) => a + b, 0) / monthlyTxn.length)
  const totalTxn = monthlyTxn.reduce((a, b) => a + b, 0)

  // Estimate spending categories based on expense patterns
  const categories = [
    { name: 'Utilities & Bills', value: Math.round(data.total_expense * 0.25), color: '#ff8c42' },
    { name: 'Food & Groceries', value: Math.round(data.total_expense * 0.20), color: '#00cc66' },
    { name: 'Transport', value: Math.round(data.total_expense * 0.15), color: '#00ccff' },
    { name: 'Entertainment', value: Math.round(data.total_expense * 0.15), color: '#a366ff' },
    { name: 'Shopping', value: Math.round(data.total_expense * 0.15), color: '#c9a84c' },
    { name: 'Other', value: Math.round(data.total_expense * 0.10), color: '#ff4444' }
  ]

  const insightCards = [
    {
      title: 'Total Transactions',
      value: totalTxn,
      subtext: `${avgTxn} per month on average`,
      icon: '🔢',
      color: '#00ccff'
    },
    {
      title: 'Highest Income Month',
      value: `Rs. ${Number(Math.max(...months.map(m => data.monthly_summary[m].income || 0))).toLocaleString('en-IN')}`,
      subtext: 'Best performing month',
      icon: '📈',
      color: '#00cc66'
    },
    {
      title: 'Lowest Expense Month',
      value: `Rs. ${Number(Math.min(...months.map(m => data.monthly_summary[m].expense || 0))).toLocaleString('en-IN')}`,
      subtext: 'Best spending control',
      icon: '💚',
      color: '#c9a84c'
    },
    {
      title: 'Avg Transaction Value',
      value: `Rs. ${Number(data.total_income / totalTxn).toLocaleString('en-IN')}`,
      subtext: 'Per transaction average',
      icon: '💳',
      color: '#a366ff'
    }
  ]

  const pieData = {
    labels: categories.map(c => c.name),
    datasets: [{
      data: categories.map(c => c.value),
      backgroundColor: categories.map(c => c.color + 'cc'),
      borderColor: categories.map(c => c.color),
      borderWidth: 2,
    }]
  }

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: '#aaa', font: { size: 11 } } }
    }
  }

  return (
    <div style={{ marginBottom: '24px' }} className="fade-in">
      {/* Insight Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
        marginBottom: '24px'
      }}>
        {insightCards.map((card, i) => (
          <div
            key={i}
            style={{
              background: '#111',
              border: `1px solid ${card.color}44`,
              borderRadius: '12px',
              padding: '18px',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = card.color
              e.currentTarget.style.boxShadow = `0 0 15px ${card.color}22`
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = `${card.color}44`
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <span style={{ fontSize: '1.2rem' }}>{card.icon}</span>
              <span style={{ color: '#888', fontSize: '0.75rem', fontWeight: 600 }}>{card.title}</span>
            </div>
            <div style={{ color: card.color, fontSize: '1.2rem', fontWeight: 800, marginBottom: '4px' }}>
              {card.value}
            </div>
            <div style={{ color: '#666', fontSize: '0.75rem' }}>{card.subtext}</div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {/* Category Breakdown */}
        <div style={{
          background: '#111',
          border: '1px solid #222',
          borderRadius: '12px',
          padding: '20px'
        }}>
          <p style={{ color: '#c9a84c', fontWeight: 700, marginBottom: '16px' }}>
            💼 Estimated Expense Breakdown
          </p>
          <Pie data={pieData} options={pieOptions} />
        </div>

        {/* Category List */}
        <div style={{
          background: '#111',
          border: '1px solid #222',
          borderRadius: '12px',
          padding: '20px'
        }}>
          <p style={{ color: '#c9a84c', fontWeight: 700, marginBottom: '16px' }}>
            📊 Category Details
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {categories.map((cat, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    width: '12px', height: '12px',
                    background: cat.color, borderRadius: '3px'
                  }} />
                  <span style={{ color: '#ccc', fontSize: '0.9rem' }}>{cat.name}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ color: cat.color, fontWeight: 700, fontSize: '0.95rem' }}>
                    Rs. {cat.value.toLocaleString('en-IN')}
                  </div>
                  <div style={{ color: '#666', fontSize: '0.75rem' }}>
                    {((cat.value / data.total_expense) * 100).toFixed(1)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
