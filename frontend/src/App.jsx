import { useState } from 'react'
import UploadPage from './components/UploadPage'
import ResultsDashboard from './components/ResultsDashboard'

export default function App() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      {!result
        ? <UploadPage onResult={setResult} loading={loading} setLoading={setLoading} />
        : <ResultsDashboard data={result} onReset={() => setResult(null)} />
      }
    </div>
  )
}
