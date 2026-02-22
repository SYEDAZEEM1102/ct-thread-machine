import React, { useState } from 'react'

const css = `
  .copy-btn { background: #21262d; border: 1px solid #30363d; color: #c9d1d9; padding: 6px 14px; border-radius: 6px; cursor: pointer; font-size: 0.85rem; transition: all 0.2s; }
  .copy-btn:hover { border-color: #58a6ff; color: #58a6ff; }
  .copy-btn.copied { background: #1b4332; border-color: #52c41a; color: #52c41a; }
`

export default function CopyButton({ text, label = 'Copy' }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return <>
    <style>{css}</style>
    <button className={`copy-btn ${copied ? 'copied' : ''}`} onClick={copy}>{copied ? 'Copied! 🧵' : label}</button>
  </>
}
