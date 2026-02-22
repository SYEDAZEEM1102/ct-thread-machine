import React, { useState } from 'react'
import CopyButton from './CopyButton'

const css = `
  .thread-preview h2 { color: #58a6ff; margin-bottom: 16px; font-size: 1.2rem; }
  .tweet-card { background: #0d1117; border: 1px solid #30363d; border-radius: 12px; padding: 16px; margin-bottom: 12px; position: relative; }
  .tweet-card:hover { border-color: #484f58; }
  .tweet-header { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
  .avatar { width: 40px; height: 40px; border-radius: 50%; background: #21262d; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; }
  .tweet-meta { flex: 1; }
  .tweet-name { font-weight: 600; color: #e6edf3; font-size: 0.95rem; }
  .tweet-handle { color: #484f58; font-size: 0.85rem; }
  .tweet-text { color: #e6edf3; font-size: 0.95rem; line-height: 1.5; white-space: pre-wrap; word-break: break-word; }
  .tweet-text-edit { width: 100%; background: #0d1117; border: 1px solid #58a6ff; border-radius: 6px; color: #e6edf3; padding: 8px; font-size: 0.95rem; font-family: inherit; resize: vertical; min-height: 60px; }
  .tweet-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 10px; }
  .char-badge { font-size: 0.75rem; padding: 2px 8px; border-radius: 10px; }
  .char-ok { background: #1b4332; color: #52c41a; }
  .char-over { background: #4a1515; color: #f85149; }
  .tweet-actions { display: flex; gap: 8px; }
  .edit-btn { background: none; border: 1px solid #30363d; color: #8b949e; padding: 4px 10px; border-radius: 6px; cursor: pointer; font-size: 0.8rem; }
  .edit-btn:hover { border-color: #58a6ff; color: #58a6ff; }
  .stats-bar { background: #161b22; border: 1px solid #30363d; border-radius: 8px; padding: 12px 16px; display: flex; gap: 24px; margin-bottom: 16px; flex-wrap: wrap; }
  .stat { text-align: center; }
  .stat-val { font-size: 1.2rem; font-weight: 700; color: #58a6ff; }
  .stat-label { font-size: 0.75rem; color: #484f58; }
  .copy-all { margin-bottom: 16px; }
  .empty-state { text-align: center; padding: 80px 20px; color: #484f58; }
  .empty-state .emoji { font-size: 3rem; margin-bottom: 12px; }
  .loading-state { text-align: center; padding: 60px; }
  .loading-state .spinner { display: inline-block; width: 40px; height: 40px; border: 3px solid #21262d; border-top-color: #58a6ff; border-radius: 50%; animation: spin 0.8s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
`

export default function ThreadPreview({ thread, onUpdateTweet, loading }) {
  const [editIdx, setEditIdx] = useState(-1)
  const [editText, setEditText] = useState('')

  if (loading) return <div className="thread-preview"><style>{css}</style><div className="loading-state"><div className="spinner"></div><p style={{marginTop:16,color:'#8b949e'}}>Generating your thread...</p></div></div>

  if (!thread || !thread.tweets) return <div className="thread-preview"><style>{css}</style><div className="empty-state"><div className="emoji">🧵</div><p>Your thread preview will appear here</p><p style={{fontSize:'0.85rem',marginTop:8}}>Paste content and hit Generate</p></div></div>

  const fullThread = thread.tweets.join('\n\n')

  const startEdit = (i) => { setEditIdx(i); setEditText(thread.tweets[i]) }
  const saveEdit = () => { onUpdateTweet(editIdx, editText); setEditIdx(-1) }

  return (
    <div className="thread-preview">
      <style>{css}</style>
      <h2>Thread Preview</h2>
      {thread.stats && (
        <div className="stats-bar">
          <div className="stat"><div className="stat-val">{thread.stats.tweet_count}</div><div className="stat-label">Tweets</div></div>
          <div className="stat"><div className="stat-val">{thread.stats.total_chars?.toLocaleString()}</div><div className="stat-label">Total Chars</div></div>
          <div className="stat"><div className="stat-val">{thread.stats.estimated_read_time}</div><div className="stat-label">Read Time</div></div>
        </div>
      )}
      <div className="copy-all"><CopyButton text={fullThread} label="Copy Entire Thread 🧵" /></div>
      {thread.tweets.map((tweet, i) => {
        const chars = tweet.length
        return (
          <div className="tweet-card" key={i}>
            <div className="tweet-header">
              <div className="avatar">🧵</div>
              <div className="tweet-meta"><div className="tweet-name">You <span style={{color:'#484f58',fontWeight:400}}>· Thread</span></div><div className="tweet-handle">@youranon</div></div>
            </div>
            {editIdx === i ? (
              <>
                <textarea className="tweet-text-edit" value={editText} onChange={e => setEditText(e.target.value)} />
                <div className="tweet-footer">
                  <span className={`char-badge ${editText.length <= 280 ? 'char-ok' : 'char-over'}`}>{editText.length}/280</span>
                  <div className="tweet-actions">
                    <button className="edit-btn" onClick={() => setEditIdx(-1)}>Cancel</button>
                    <button className="edit-btn" style={{borderColor:'#58a6ff',color:'#58a6ff'}} onClick={saveEdit}>Save</button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="tweet-text">{tweet}</div>
                <div className="tweet-footer">
                  <span className={`char-badge ${chars <= 280 ? 'char-ok' : 'char-over'}`}>{chars}/280</span>
                  <div className="tweet-actions">
                    <button className="edit-btn" onClick={() => startEdit(i)}>✏️ Edit</button>
                    <CopyButton text={tweet} label="📋" />
                  </div>
                </div>
              </>
            )}
          </div>
        )
      })}
    </div>
  )
}
