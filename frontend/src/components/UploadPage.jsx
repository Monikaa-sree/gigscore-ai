import { useState, useRef } from 'react'
import axios from 'axios'

export default function UploadPage({ onResult, loading, setLoading }) {
  const [file, setFile] = useState(null)
  const [drag, setDrag] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef()

  const handleFile = (f) => {
    if (!f) return
    if (!f.name.endsWith('.pdf')) { setError('Please upload a PDF file only.'); return }
    setError('')
    setFile(f)
  }

  const handleDrop = (e) => {
    e.preventDefault(); setDrag(false)
    handleFile(e.dataTransfer.files[0])
  }

  const handleSubmit = async () => {
    if (!file) { setError('Please select a PDF file first.'); return }
    setLoading(true); setError('')
    const form = new FormData()
    form.append('file', file)
    try {
      const res = await axios.post('http://localhost:8000/analyze', form, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      onResult(res.data)
    } catch (e) {
      setError(e.response?.data?.detail || 'Something went wrong. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Logo & Title */}
      <div className="text-center mb-10 fade-in">
        <div className="text-5xl mb-3">💸</div>
        <h1 style={{ color: '#c9a84c', fontSize: '3rem', fontWeight: 900, letterSpacing: '2px' }}>
          GigScore AI
        </h1>
        <p style={{ color: '#888', fontSize: '1.1rem', marginTop: '8px' }}>
          Turning UPI History into Financial Identity — In 60 Seconds
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '16px', flexWrap: 'wrap' }}>
          {['450M Gig Workers', 'AI Powered', 'Bank Ready', 'Free'].map(tag => (
            <span key={tag} style={{
              background: '#1a1a1a', border: '1px solid #c9a84c44',
              color: '#c9a84c', padding: '4px 14px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 600
            }}>{tag}</span>
          ))}
        </div>
      </div>

      {/* Upload Card */}
      <div style={{
        background: '#111', border: `2px dashed ${drag ? '#c9a84c' : '#333'}`,
        borderRadius: '16px', padding: '48px', textAlign: 'center',
        maxWidth: '520px', width: '100%', cursor: 'pointer',
        transition: 'all 0.2s', transform: drag ? 'scale(1.02)' : 'scale(1)'
      }}
        onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
        onDragLeave={() => setDrag(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current.click()}
      >
        <input ref={inputRef} type="file" accept=".pdf" style={{ display: 'none' }}
          onChange={(e) => handleFile(e.target.files[0])} />

        <div style={{ fontSize: '3.5rem', marginBottom: '16px' }}>
          {file ? '✅' : '📄'}
        </div>

        {file ? (
          <>
            <p style={{ color: '#c9a84c', fontWeight: 700, fontSize: '1rem' }}>{file.name}</p>
            <p style={{ color: '#888', fontSize: '0.85rem', marginTop: '4px' }}>
              {(file.size / 1024).toFixed(1)} KB — Ready to analyse
            </p>
          </>
        ) : (
          <>
            <p style={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>
              Drop your UPI Statement PDF here
            </p>
            <p style={{ color: '#666', fontSize: '0.85rem', marginTop: '8px' }}>
              or click to browse — PhonePe · GPay · Paytm
            </p>
          </>
        )}
      </div>

      {error && (
        <p style={{ color: '#ff4444', marginTop: '12px', fontSize: '0.88rem' }}>⚠ {error}</p>
      )}

      {/* Analyse Button */}
      <button
        onClick={handleSubmit}
        disabled={!file || loading}
        style={{
          marginTop: '24px', padding: '14px 48px',
          background: file && !loading ? '#c9a84c' : '#333',
          color: file && !loading ? '#000' : '#666',
          border: 'none', borderRadius: '10px',
          fontSize: '1.05rem', fontWeight: 800,
          cursor: file && !loading ? 'pointer' : 'not-allowed',
          letterSpacing: '1px', transition: 'all 0.2s',
          minWidth: '220px'
        }}
      >
        {loading ? (
          <span style={{ display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}>
            <span className="spinner" style={{
              display: 'inline-block', width: '18px', height: '18px',
              border: '2px solid #666', borderTop: '2px solid #c9a84c',
              borderRadius: '50%'
            }} />
            Analysing PDF...
          </span>
        ) : 'Generate GigScore →'}
      </button>

      {/* How it works */}
      <div style={{ marginTop: '48px', maxWidth: '520px', width: '100%' }}>
        <p style={{ color: '#555', textAlign: 'center', fontSize: '0.8rem', marginBottom: '16px' }}>HOW IT WORKS</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { step: '01', label: 'Upload UPI PDF' },
            { step: '02', label: 'AI Analyses' },
            { step: '03', label: 'GigScore Generated' },
            { step: '04', label: 'Download Report' },
          ].map(s => (
            <div key={s.step} style={{
              background: '#111', border: '1px solid #222',
              borderRadius: '10px', padding: '12px 16px', textAlign: 'center', minWidth: '100px'
            }}>
              <div style={{ color: '#c9a84c', fontWeight: 800, fontSize: '1.1rem' }}>{s.step}</div>
              <div style={{ color: '#aaa', fontSize: '0.78rem', marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <p style={{ color: '#333', fontSize: '0.75rem', marginTop: '32px' }}>
        Your data is processed securely and deleted after scoring. Zero raw data stored.
      </p>
    </div>
  )
}
