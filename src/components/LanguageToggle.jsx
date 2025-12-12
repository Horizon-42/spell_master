import React from 'react'

function LanguageToggle({ language, setLanguage }) {
  return (
    <div className="language-toggle">
      <button 
        className={`lang-btn ${language === 'en' ? 'active' : ''}`}
        onClick={() => setLanguage('en')}
      >
        <span className="flag">🇬🇧</span>
        English
      </button>
      <button 
        className={`lang-btn ${language === 'de' ? 'active' : ''}`}
        onClick={() => setLanguage('de')}
      >
        <span className="flag">🇩🇪</span>
        Deutsch
      </button>
    </div>
  )
}

export default LanguageToggle

