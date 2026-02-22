import React from 'react'

const css = `
  .hooks { margin-bottom: 24px; }
  .hooks h3 { color: #58a6ff; margin-bottom: 12px; }
  .hook-card { background: #0d1117; border: 1px solid #30363d; border-radius: 8px; padding: 14px; margin-bottom: 8px; cursor: pointer; transition: all 0.2s; }
  .hook-card:hover { border-color: #58a6ff; transform: translateX(4px); }
  .hook-text { color: #e6edf3; font-size: 0.95rem; margin-bottom: 8px; }
  .hook-meta { display: flex; justify-content: space-between; align-items: center; }
  .fire-rating { font-size: 0.9rem; }
  .hook-hint { color: #484f58; font-size: 0.8rem; }
`

export default function HookOptions({ hooks, onSelect }) {
  if (!hooks || !hooks.length) return null
  return (
    <div className="hooks">
      <style>{css}</style>
      <h3>🎣 Hook Options — Click to select</h3>
      {hooks.map((h, i) => (
        <div className="hook-card" key={i} onClick={() => onSelect(h.hook)}>
          <div className="hook-text">{h.hook}</div>
          <div className="hook-meta">
            <span className="fire-rating">{'🔥'.repeat(h.fire_rating || 3)}</span>
            <span className="hook-hint">Click to use as opener</span>
          </div>
        </div>
      ))}
    </div>
  )
}
