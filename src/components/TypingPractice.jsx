import React, { useState, useEffect, useRef, useCallback } from 'react'
import { getWords, getSentence, getParagraph, fetchWordData, playAudio } from '../services/api'

function TypingPractice({ mode, language, updateStats }) {
  const [text, setText] = useState('')
  const [userInput, setUserInput] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [wordData, setWordData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [correctChars, setCorrectChars] = useState(0)
  const [totalChars, setTotalChars] = useState(0)
  const [wordsCompleted, setWordsCompleted] = useState(0)
  const [showHint, setShowHint] = useState(false)
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)
  const inputRef = useRef(null)

  // Speech synthesis helper function
  const speakText = async (textToSpeak, lang) => {
    if (!('speechSynthesis' in window) || !textToSpeak) return
    
    speechSynthesis.cancel()
    await new Promise(r => setTimeout(r, 50))
    
    const utterance = new SpeechSynthesisUtterance(textToSpeak)
    utterance.lang = lang === 'de' ? 'de-DE' : 'en-US'
    utterance.rate = 0.85
    utterance.volume = 1
    
    // Try to find a matching voice
    const voices = speechSynthesis.getVoices()
    const langCode = lang === 'de' ? 'de' : 'en'
    const voice = voices.find(v => v.lang.startsWith(langCode))
    if (voice) utterance.voice = voice
    
    await new Promise((resolve) => {
      utterance.onend = resolve
      utterance.onerror = resolve
      speechSynthesis.speak(utterance)
      // Fallback timeout
      setTimeout(resolve, Math.max(3000, textToSpeak.length * 80))
    })
  }

  // Load new content based on mode
  const loadContent = useCallback(async () => {
    setIsLoading(true)
    setUserInput('')
    setCurrentIndex(0)
    setShowHint(false)

    let newText = ''
    let newWordData = null
    
    if (mode === 'word') {
      const words = getWords(language, 1)
      newText = words[0]
      newWordData = await fetchWordData(newText, language)
      setWordData(newWordData)
    } else if (mode === 'sentence') {
      newText = getSentence(language)
      setWordData(null)
    } else if (mode === 'paragraph') {
      newText = getParagraph(language)
      setWordData(null)
    }

    setText(newText)
    setIsLoading(false)
    
    // Focus input after loading
    setTimeout(() => {
      inputRef.current?.focus()
    }, 100)

    // Auto-play audio at the START of each practice (for word and sentence modes)
    if (mode === 'word' || mode === 'sentence') {
      setTimeout(async () => {
        setIsPlayingAudio(true)
        
        if (mode === 'word' && newWordData?.audio) {
          await playAudio(newWordData.audio)
        } else {
          await speakText(newText, language)
        }
        
        setIsPlayingAudio(false)
      }, 300)
    }
  }, [mode, language])

  // Load content when mode or language changes
  useEffect(() => {
    loadContent()
  }, [loadContent])

  // Handle keyboard input
  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault()
      setShowHint(!showHint)
      return
    }
    
    if (e.key === 'Escape') {
      e.preventDefault()
      loadContent()
      return
    }

    if (e.key === 'Enter' && currentIndex >= text.length) {
      e.preventDefault()
      handleComplete()
      return
    }
  }

  const handleInputChange = (e) => {
    const value = e.target.value
    const newChar = value[value.length - 1]
    
    if (currentIndex >= text.length) return
    
    const expectedChar = text[currentIndex]
    
    // For English: ignore case (case-insensitive)
    // For German: keep case-sensitive
    let isCorrect
    if (language === 'en') {
      isCorrect = newChar?.toLowerCase() === expectedChar?.toLowerCase()
    } else {
      isCorrect = newChar === expectedChar
    }

    setTotalChars(prev => prev + 1)
    
    if (isCorrect) {
      setCorrectChars(prev => prev + 1)
      setCurrentIndex(prev => prev + 1)
      setUserInput(value)
      
      if (currentIndex + 1 >= text.length) {
        setTimeout(() => handleComplete(), 300)
      }
    }

    updateStats({
      correctChars: correctChars + (isCorrect ? 1 : 0),
      totalChars: totalChars + 1,
      wordsCompleted
    })
  }

  const handleComplete = async () => {
    if (isPlayingAudio) return
    
    const currentText = text
    const currentWordData = wordData
    const currentMode = mode
    const currentLanguage = language
    
    const newWordsCompleted = wordsCompleted + 1
    setWordsCompleted(newWordsCompleted)
    updateStats({
      correctChars,
      totalChars,
      wordsCompleted: newWordsCompleted
    })

    // For WORD mode: play audio again at the end as confirmation
    if (currentMode === 'word') {
      setIsPlayingAudio(true)
      if (currentWordData?.audio) {
        await playAudio(currentWordData.audio)
      } else {
        await speakText(currentText, currentLanguage)
      }
      setIsPlayingAudio(false)
    }
    
    // Load next content (audio will auto-play at the start)
    loadContent()
  }

  // Manual play audio button
  const handlePlayAudio = async () => {
    if (isPlayingAudio) return
    
    setIsPlayingAudio(true)
    
    if (mode === 'word' && wordData?.audio) {
      await playAudio(wordData.audio)
    } else {
      await speakText(text, language)
    }
    
    setIsPlayingAudio(false)
  }

  // Render the text with highlighting
  const renderText = () => {
    return text.split('').map((char, index) => {
      let className = 'char'
      
      if (index < currentIndex) {
        className += ' correct'
      } else if (index === currentIndex) {
        className += ' current'
      } else {
        className += ' pending'
      }

      const displayChar = char === ' ' ? '\u00A0' : char

      return (
        <span key={index} className={className}>
          {displayChar}
        </span>
      )
    })
  }

  if (isLoading) {
    return (
      <div className="typing-practice loading">
        <div className="loader">
          <div className="spinner"></div>
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="typing-practice">
      <div className="practice-header">
        <div className="mode-info">
          <span className="mode-badge">
            {mode === 'word' ? '📝 Word Mode' : mode === 'sentence' ? '📜 Sentence Mode' : '📄 Paragraph Mode'}
          </span>
          <span className="language-badge">
            {language === 'en' ? '🇬🇧 English' : '🇩🇪 Deutsch'}
          </span>
        </div>
        
        <div className="controls-row">
          <button 
            className={`audio-btn ${isPlayingAudio ? 'playing' : ''}`} 
            onClick={handlePlayAudio} 
            title="Listen to pronunciation"
            disabled={isPlayingAudio}
          >
            {isPlayingAudio ? '🔊 Playing...' : '🔊 Listen'}
          </button>
          <button className="skip-btn" onClick={loadContent} title="Skip to next (Esc)">
            ⏭️ Skip
          </button>
        </div>
      </div>

      {wordData?.definition && (
        <div className="definition">
          <strong>Definition:</strong> {wordData.definition}
        </div>
      )}

      <div className="text-display" onClick={() => inputRef.current?.focus()}>
        <div className={`text-content ${mode}`}>
          {renderText()}
        </div>
        <div className="cursor-line"></div>
      </div>

      <input
        ref={inputRef}
        type="text"
        className="hidden-input"
        value={userInput}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        autoFocus
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck="false"
      />

      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${(currentIndex / text.length) * 100}%` }}
        ></div>
      </div>

      <div className="hints">
        <p>Press <kbd>Tab</kbd> to show/hide hint • <kbd>Esc</kbd> to skip • <kbd>Enter</kbd> when complete</p>
        {showHint && (
          <div className="hint-text">
            <strong>Hint:</strong> {text}
          </div>
        )}
      </div>

      <div className="keyboard-visual">
        <div className="next-key">
          {currentIndex < text.length && (
            <>
              <span className="next-label">Next key:</span>
              <kbd className="next-char">
                {text[currentIndex] === ' ' ? 'Space' : text[currentIndex]}
              </kbd>
            </>
          )}
          {currentIndex >= text.length && !isPlayingAudio && (
            <span className="complete-message">✓ Complete! Press Enter for next</span>
          )}
          {isPlayingAudio && (
            <span className="playing-message">🔊 Playing audio...</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default TypingPractice
