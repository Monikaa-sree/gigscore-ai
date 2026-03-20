import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  Title, Tooltip, Legend, ArcElement
} from 'chart.js'
import { Bar, Pie } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement)

export default function IncomeChart({ monthly, totalIncome, totalExpense }) {
  const months = Object.keys(monthly).filter(m => m !== 'Unknown')
  const incomes = months.map(m => monthly[m].income || 0)
  const expenses = months.map(m => monthly[m].expense || 0)

  const barData = {
    labels: months,
    datasets: [
      {
        label: 'Income (Rs.)',
        data: incomes,
        backgroundColor: 'rgba(201,168,76,0.8)',
        borderColor: '#c9a84c',
        borderWidth: 1,
        borderRadius: 6,
      },
      {
        label: 'Expense (Rs.)',
        data: expenses,
        backgroundColor: 'rgba(255,68,68,0.6)',
        borderColor: '#ff4444',
        borderWidth: 1,
        borderRadius: 6,
      }
    ]
  }

  const barOptions = {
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

  const pieData = {
    labels: ['Income', 'Expense'],
    datasets: [{
      data: [totalIncome, totalExpense],
      backgroundColor: ['rgba(0,204,102,0.8)', 'rgba(255,68,68,0.7)'],
      borderColor: ['#00cc66', '#ff4444'],
      borderWidth: 2,
    }]
  }

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: '#aaa', font: { size: 12 } } }
    }
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
      <div style={{ background: '#111', borderRadius: '12px', padding: '20px', border: '1px solid #222' }}>
        <p style={{ color: '#c9a84c', fontWeight: 700, marginBottom: '16px' }}>Monthly Income vs Expense</p>
        <Bar data={barData} options={barOptions} />
      </div>
      <div style={{ background: '#111', borderRadius: '12px', padding: '20px', border: '1px solid #222' }}>
        <p style={{ color: '#c9a84c', fontWeight: 700, marginBottom: '16px' }}>Income vs Expense Ratio</p>
        <Pie data={pieData} options={pieOptions} />
        <div style={{ marginTop: '16px', textAlign: 'center' }}>
          <p style={{ color: '#888', fontSize: '0.8rem' }}>Total Income</p>
          <p style={{ color: '#00cc66', fontWeight: 700 }}>Rs. {Number(totalIncome).toLocaleString('en-IN')}</p>
          <p style={{ color: '#888', fontSize: '0.8rem', marginTop: '8px' }}>Total Expense</p>
          <p style={{ color: '#ff4444', fontWeight: 700 }}>Rs. {Number(totalExpense).toLocaleString('en-IN')}</p>
        </div>
      </div>
    </div>
  )
}
