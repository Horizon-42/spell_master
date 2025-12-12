import { useState } from 'react'
import './App.css'
import TypingPractice from './components/TypingPractice'
import ModeSelector from './components/ModeSelector'
import LanguageToggle from './components/LanguageToggle'
import Header from './components/Header'
import Stats from './components/Stats'

function App() {
  const [mode, setMode] = useState('word') // 'word', 'sentence', 'paragraph'
  const [language, setLanguage] = useState('en') // 'en', 'de'
  const [stats, setStats] = useState({
    correctChars: 0,
    totalChars: 0,
    wordsCompleted: 0,
    accuracy: 100
  })

  const updateStats = (newStats) => {
    setStats(prev => ({
      ...prev,
      ...newStats,
      accuracy: newStats.totalChars > 0 
        ? Math.round((newStats.correctChars / newStats.totalChars) * 100) 
        : 100
    }))
  }

  return (
    <div className="app">
      <div className="background-effects">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
      
      <div className="container">
        <Header />
        
        <div className="controls">
          <LanguageToggle language={language} setLanguage={setLanguage} />
          <ModeSelector mode={mode} setMode={setMode} />
        </div>

        <Stats stats={stats} />
        
        <TypingPractice 
          mode={mode} 
          language={language} 
          updateStats={updateStats}
        />
      </div>
    </div>
  )
}

export default App
