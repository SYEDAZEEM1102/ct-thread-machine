import React, { useState } from 'react'

const css = `
  .input-panel label { display: block; color: #8b949e; font-size: 0.85rem; margin-bottom: 6px; margin-top: 16px; }
  .input-panel textarea { width: 100%; background: #0d1117; border: 1px solid #30363d; border-radius: 6px; color: #c9d1d9; padding: 12px; font-size: 0.95rem; resize: vertical; min-height: 180px; font-family: inherit; }
  .input-panel textarea:focus { outline: none; border-color: #58a6ff; }
  .char-count { text-align: right; font-size: 0.8rem; color: #484f58; }
  .selector { display: flex; gap: 8px; flex-wrap: wrap; }
  .sel-btn { padding: 8px 14px; border-radius: 20px; border: 1px solid #30363d; background: #21262d; color: #c9d1d9; cursor: pointer; font-size: 0.85rem; transition: all 0.2s; }
  .sel-btn:hover { border-color: #58a6ff; }
  .sel-btn.active { background: #58a6ff; color: #0d1117; border-color: #58a6ff; font-weight: 600; }
  .gen-btn { width: 100%; padding: 14px; border: none; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; margin-top: 20px; transition: all 0.2s; }
  .gen-btn.primary { background: #58a6ff; color: #0d1117; }
  .gen-btn.primary:hover { background: #79c0ff; }
  .gen-btn.secondary { background: #21262d; color: #c9d1d9; border: 1px solid #30363d; margin-top: 10px; }
  .gen-btn.secondary:hover { border-color: #58a6ff; }
  .gen-btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .file-upload { margin-top: 8px; }
  .file-upload input { color: #8b949e; font-size: 0.85rem; }
`

const STYLES = [
  { id: 'alpha_call', label: '🎯 Alpha Call' },
  { id: 'educational', label: '📚 Educational' },
  { id: 'hot_take', label: '🔥 Hot Take' },
  { id: 'narrative', label: '📖 Narrative' },
  { id: 'data_driven', label: '📊 Data Driven' },
]
const LENGTHS = [
  { id: 'short', label: 'Short (5-7)' },
  { id: 'medium', label: 'Medium (8-12)' },
  { id: 'long', label: 'Long (13-20)' },
]
const TONES = [
  { id: 'miles_deutscher', label: '📈 Miles' },
  { id: 'cobie', label: '🧠 Cobie' },
  { id: 'hsaka', label: '📉 Hsaka' },
  { id: 'professional', label: '🏦 Professional' },
  { id: 'degen', label: '🦍 Degen' },
]

export default function InputPanel({ onGenerate, onGenerateHooks, loading }) {
  const [content, setContent] = useState('')
  const [style, setStyle] = useState('educational')
  const [length, setLength] = useState('medium')
  const [tone, setTone] = useState('miles_deutscher')

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => setContent(ev.target.result)
    reader.readAsText(file)
  }

  return (
    <div className="input-panel">
      <style>{css}</style>
      <label>Content</label>
      <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Paste your article, script, or research here..." />
      <div className="char-count">{content.length.toLocaleString()} chars</div>
      <div className="file-upload">
        <input type="file" accept=".txt,.md,.pdf" onChange={handleFile} />
      </div>

      <label>Style</label>
      <div className="selector">
        {STYLES.map(s => <button key={s.id} className={`sel-btn ${style === s.id ? 'active' : ''}`} onClick={() => setStyle(s.id)}>{s.label}</button>)}
      </div>

      <label>Thread Length</label>
      <div className="selector">
        {LENGTHS.map(l => <button key={l.id} className={`sel-btn ${length === l.id ? 'active' : ''}`} onClick={() => setLength(l.id)}>{l.label}</button>)}
      </div>

      <label>Tone</label>
      <div className="selector">
        {TONES.map(t => <button key={t.id} className={`sel-btn ${tone === t.id ? 'active' : ''}`} onClick={() => setTone(t.id)}>{t.label}</button>)}
      </div>

      <button className="gen-btn primary" disabled={!content.trim() || loading} onClick={() => onGenerate({ content, style, thread_length: length, tone })}>
        {loading ? 'Generating...' : 'Generate Thread 🧵'}
      </button>
      <button className="gen-btn secondary" disabled={!content.trim() || loading} onClick={() => onGenerateHooks(content.slice(0, 500))}>
        Generate Hook Options 🎣
      </button>
    </div>
  )
}
