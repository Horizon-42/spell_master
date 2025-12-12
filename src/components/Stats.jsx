import React from 'react'

function Stats({ stats }) {
  return (
    <div className="stats">
      <div className="stat-item">
        <span className="stat-value">{stats.wordsCompleted}</span>
        <span className="stat-label">Words</span>
      </div>
      <div className="stat-item">
        <span className="stat-value">{stats.correctChars}</span>
        <span className="stat-label">Correct</span>
      </div>
      <div className="stat-item accuracy">
        <span className="stat-value">{stats.accuracy}%</span>
        <span className="stat-label">Accuracy</span>
      </div>
    </div>
  )
}

export default Stats

