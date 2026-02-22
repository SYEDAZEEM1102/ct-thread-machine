import React, { useState } from 'react'
import InputPanel from './components/InputPanel'
import ThreadPreview from './components/ThreadPreview'
import HookOptions from './components/HookOptions'

const styles = `
  .app { display: flex; min-height: 100vh; }
  .app-header { text-align: center; padding: 20px; border-bottom: 1px solid #21262d; background: #161b22; }
  .app-header h1 { font-size: 1.8rem; color: #58a6ff; }
  .app-header p { color: #8b949e; margin-top: 4px; }
  .app-body { display: flex; flex: 1; }
  .panel { flex: 1; padding: 24px; overflow-y: auto; }
  .panel-left { border-right: 1px solid #21262d; background: #0d1117; }
  .panel-right { background: #161b22; }
  @media (max-width: 900px) { .app-body { flex-direction: column; } .panel-left { border-right: none; border-bottom: 1px solid #21262d; } }
`

export default function App() {
  const [thread, setThread] = useState(null)
  const [hooks, setHooks] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const generate = async (params) => {
    setLoading(true); setError(''); setHooks(null)
    try {
      const r = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(params) })
      if (!r.ok) throw new Error(await r.text())
      setThread(await r.json())
    } catch (e) { setError(e.message) } finally { setLoading(false) }
  }

  const generateHooks = async (topic) => {
    setLoading(true); setError('')
    try {
      const r = await fetch('/api/hooks', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ topic }) })
      if (!r.ok) throw new Error(await r.text())
      setHooks(await r.json())
    } catch (e) { setError(e.message) } finally { setLoading(false) }
  }

  const selectHook = (hookText) => {
    if (thread) {
      const tweets = [...thread.tweets]
      tweets[0] = `1/ ${hookText}`
      setThread({ ...thread, hook: hookText, tweets })
    }
    setHooks(null)
  }

  const updateTweet = (idx, text) => {
    if (!thread) return
    const tweets = [...thread.tweets]
    tweets[idx] = text
    setThread({ ...thread, tweets, hook: idx === 0 ? text.replace(/^\d+\/\s*/, '') : thread.hook })
  }

  return (
    <>
      <style>{styles}</style>
      <div className="app" style={{ flexDirection: 'column' }}>
        <div className="app-header">
          <h1>🧵 CT Thread Machine</h1>
          <p>Paste content. Get viral threads.</p>
        </div>
        <div className="app-body">
          <div className="panel panel-left">
            <InputPanel onGenerate={generate} onGenerateHooks={generateHooks} loading={loading} />
            {error && <p style={{ color: '#f85149', marginTop: 12 }}>{error}</p>}
          </div>
          <div className="panel panel-right">
            {hooks && <HookOptions hooks={hooks} onSelect={selectHook} />}
            <ThreadPreview thread={thread} onUpdateTweet={updateTweet} loading={loading} />
          </div>
        </div>
      </div>
    </>
  )
}
