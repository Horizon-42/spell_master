import React from 'react'

function ModeSelector({ mode, setMode }) {
  const modes = [
    { id: 'word', label: 'Words', icon: '📝' },
    { id: 'sentence', label: 'Sentences', icon: '📜' },
    { id: 'paragraph', label: 'Paragraphs', icon: '📄' }
  ]

  return (
    <div className="mode-selector">
      {modes.map(m => (
        <button
          key={m.id}
          className={`mode-btn ${mode === m.id ? 'active' : ''}`}
          onClick={() => setMode(m.id)}
        >
          <span className="mode-icon">{m.icon}</span>
          <span className="mode-label">{m.label}</span>
        </button>
      ))}
    </div>
  )
}

export default ModeSelector

