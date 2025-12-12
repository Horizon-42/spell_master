# SpellMaster - Project Documentation

A comprehensive guide to understanding the SpellMaster typing practice application.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Data Flow](#data-flow)
5. [Component Deep Dive](#component-deep-dive)
6. [API Service](#api-service)
7. [Key React Concepts Used](#key-react-concepts-used)
8. [Styling Architecture](#styling-architecture)
9. [How Features Work](#how-features-work)

---

## Project Overview

SpellMaster is a React-based web application designed to help users practice spelling in English and German. Users type words, sentences, or paragraphs while receiving real-time feedback on their accuracy.

### Core Features:
- **Three Practice Modes**: Word, Sentence, Paragraph
- **Two Languages**: English (case-insensitive) and German (case-sensitive)
- **Audio Pronunciation**: Uses Dictionary API and Web Speech API
- **Real-time Feedback**: Characters highlight as correct/incorrect
- **Statistics Tracking**: Accuracy, words completed, correct characters

---

## Technology Stack

```
┌─────────────────────────────────────────────┐
│                  Frontend                    │
├─────────────────────────────────────────────┤
│  React 18        - UI Framework             │
│  Vite            - Build Tool & Dev Server  │
│  CSS3            - Styling (no frameworks)  │
│  Web Speech API  - Text-to-Speech           │
├─────────────────────────────────────────────┤
│               External APIs                  │
├─────────────────────────────────────────────┤
│  Free Dictionary API - Word definitions     │
│                       & audio files         │
└─────────────────────────────────────────────┘
```

---

## Project Structure

```
src/
├── main.jsx                 # Entry point - renders App into DOM
├── App.jsx                  # Main component - manages global state
├── App.css                  # All styles for the application
├── index.css                # Base reset styles
│
├── components/
│   ├── Header.jsx           # Logo and tagline
│   ├── LanguageToggle.jsx   # English/German switcher
│   ├── ModeSelector.jsx     # Word/Sentence/Paragraph selector
│   ├── Stats.jsx            # Statistics display
│   └── TypingPractice.jsx   # ⭐ Main typing interface (core logic)
│
└── services/
    └── api.js               # Data sources and API functions
```

### File Relationships Diagram

```
                    ┌──────────────┐
                    │   main.jsx   │
                    │ (Entry Point)│
                    └──────┬───────┘
                           │
                           ▼
                    ┌──────────────┐
                    │   App.jsx    │◄──── App.css
                    │ (Root State) │
                    └──────┬───────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
┌───────────────┐  ┌───────────────┐  ┌───────────────┐
│    Header     │  │LanguageToggle│  │ ModeSelector  │
└───────────────┘  └───────────────┘  └───────────────┘
                           │
                           ▼
                   ┌───────────────┐
                   │     Stats     │
                   └───────────────┘
                           │
                           ▼
                   ┌───────────────┐
                   │TypingPractice │◄──── api.js
                   │  (Core Logic) │      (Data & Audio)
                   └───────────────┘
```

---

## Data Flow

### State Management Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                          App.jsx                                 │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │  State:                                                  │    │
│  │  • mode: 'word' | 'sentence' | 'paragraph'              │    │
│  │  • language: 'en' | 'de'                                │    │
│  │  • stats: { correctChars, totalChars, wordsCompleted }  │    │
│  └─────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ Props passed down
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     TypingPractice.jsx                          │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │  Local State:                                            │    │
│  │  • text: current word/sentence/paragraph                │    │
│  │  • userInput: what user has typed                       │    │
│  │  • currentIndex: position in text                       │    │
│  │  • wordData: { audio, definition } from API             │    │
│  │  • isPlayingAudio: prevents double-triggers             │    │
│  └─────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘
```

### Typing Flow Sequence

```
User Types a Character
         │
         ▼
┌─────────────────────┐
│  handleInputChange  │
│  (Event Handler)    │
└─────────┬───────────┘
          │
          ▼
┌─────────────────────┐     ┌─────────────────────┐
│ Compare typed char  │────►│ English? Ignore case│
│ with expected char  │     │ German? Case matters│
└─────────┬───────────┘     └─────────────────────┘
          │
    ┌─────┴─────┐
    │           │
    ▼           ▼
┌────────┐  ┌────────┐
│Correct │  │ Wrong  │
└────┬───┘  └────┬───┘
     │           │
     ▼           ▼
┌────────────┐  ┌────────────┐
│Move to next│  │Stay at same│
│ character  │  │ character  │
└────────────┘  └────────────┘
     │
     ▼
┌─────────────────────┐
│ Is text complete?   │
└─────────┬───────────┘
          │ Yes
          ▼
┌─────────────────────┐
│   handleComplete    │
│  • Play audio       │
│  • Wait for finish  │
│  • Load next text   │
└─────────────────────┘
```

---

## Component Deep Dive

### 1. App.jsx - The Root Component

```jsx
// This is the main container that holds all state and child components

function App() {
  // MODE: Controls what type of text to practice
  const [mode, setMode] = useState('word')  // 'word' | 'sentence' | 'paragraph'
  
  // LANGUAGE: Controls which language to use
  const [language, setLanguage] = useState('en')  // 'en' | 'de'
  
  // STATS: Tracks user performance
  const [stats, setStats] = useState({
    correctChars: 0,    // How many characters typed correctly
    totalChars: 0,      // Total characters attempted
    wordsCompleted: 0,  // How many words/sentences completed
    accuracy: 100       // Calculated percentage
  })

  // This function is passed to TypingPractice to update stats
  const updateStats = (newStats) => {
    setStats(prev => ({
      ...prev,
      ...newStats,
      accuracy: /* calculate percentage */
    }))
  }

  return (
    <div className="app">
      {/* Background visual effects */}
      <div className="background-effects">...</div>
      
      <div className="container">
        <Header />
        
        {/* Controls section */}
        <div className="controls">
          <LanguageToggle language={language} setLanguage={setLanguage} />
          <ModeSelector mode={mode} setMode={setMode} />
        </div>

        <Stats stats={stats} />
        
        {/* Main typing area - receives all the props it needs */}
        <TypingPractice 
          mode={mode} 
          language={language} 
          updateStats={updateStats}
        />
      </div>
    </div>
  )
}
```

**Key Concept: Props Flow**
```
App (parent)
  │
  ├── language ────────► LanguageToggle (displays current, can change)
  ├── setLanguage ─────► LanguageToggle (callback to change language)
  │
  ├── mode ────────────► ModeSelector (displays current, can change)
  ├── setMode ─────────► ModeSelector (callback to change mode)
  │
  ├── stats ───────────► Stats (displays the numbers)
  │
  └── mode, language, updateStats ──► TypingPractice (uses all three)
```

---

### 2. TypingPractice.jsx - The Core Component

This is the heart of the application. Let's break it down:

#### State Variables

```jsx
function TypingPractice({ mode, language, updateStats }) {
  // The text user needs to type (word, sentence, or paragraph)
  const [text, setText] = useState('')
  
  // What the user has typed so far
  const [userInput, setUserInput] = useState('')
  
  // Current position in the text (which character we're on)
  const [currentIndex, setCurrentIndex] = useState(0)
  
  // Word data from Dictionary API (includes audio URL and definition)
  const [wordData, setWordData] = useState(null)
  
  // Loading state while fetching content
  const [isLoading, setIsLoading] = useState(true)
  
  // Statistics counters
  const [correctChars, setCorrectChars] = useState(0)
  const [totalChars, setTotalChars] = useState(0)
  const [wordsCompleted, setWordsCompleted] = useState(0)
  
  // UI state
  const [showHint, setShowHint] = useState(false)
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)
  
  // Reference to the hidden input element
  const inputRef = useRef(null)
```

#### Loading Content Function

```jsx
// useCallback memoizes the function - it only recreates when dependencies change
const loadContent = useCallback(async () => {
  setIsLoading(true)
  setUserInput('')
  setCurrentIndex(0)
  setShowHint(false)

  let newText = ''
  
  if (mode === 'word') {
    // Get a random word from our word list
    const words = getWords(language, 1)
    newText = words[0]
    
    // Fetch audio and definition from Dictionary API
    const data = await fetchWordData(newText, language)
    setWordData(data)
    
  } else if (mode === 'sentence') {
    newText = getSentence(language)
    setWordData(null)  // No dictionary data for sentences
    
  } else if (mode === 'paragraph') {
    newText = getParagraph(language)
    setWordData(null)
  }

  setText(newText)
  setIsLoading(false)
  
  // Auto-focus the input so user can start typing
  setTimeout(() => {
    inputRef.current?.focus()
  }, 100)
}, [mode, language])  // Recreate function if mode or language changes
```

#### Input Handling

```jsx
const handleInputChange = (e) => {
  const value = e.target.value
  const newChar = value[value.length - 1]  // Get the last typed character
  
  if (currentIndex >= text.length) return  // Already complete
  
  const expectedChar = text[currentIndex]  // What we expect at this position
  
  // CASE SENSITIVITY LOGIC:
  // English: 'A' and 'a' are treated the same
  // German: 'A' and 'a' are different (nouns are capitalized!)
  let isCorrect
  if (language === 'en') {
    isCorrect = newChar?.toLowerCase() === expectedChar?.toLowerCase()
  } else {
    isCorrect = newChar === expectedChar
  }

  setTotalChars(prev => prev + 1)  // Count this attempt
  
  if (isCorrect) {
    setCorrectChars(prev => prev + 1)  // Count as correct
    setCurrentIndex(prev => prev + 1)  // Move to next character
    setUserInput(value)
    
    // Check if we've finished the entire text
    if (currentIndex + 1 >= text.length) {
      setTimeout(() => handleComplete(), 300)  // Small delay for visual feedback
    }
  }
  // If incorrect: do nothing (don't advance, don't update input)
  
  // Update parent component's stats
  updateStats({
    correctChars: correctChars + (isCorrect ? 1 : 0),
    totalChars: totalChars + 1,
    wordsCompleted
  })
}
```

#### Completion Handler

```jsx
const handleComplete = async () => {
  if (isPlayingAudio) return  // Prevent double-triggers
  
  // IMPORTANT: Capture values before any state changes
  // React state can become "stale" in async functions
  const currentText = text
  const currentWordData = wordData
  const currentMode = mode
  const currentLanguage = language
  
  // Update stats
  const newWordsCompleted = wordsCompleted + 1
  setWordsCompleted(newWordsCompleted)
  updateStats({ correctChars, totalChars, wordsCompleted: newWordsCompleted })

  // WORD MODE: Play pronunciation audio, wait for it to finish
  if (currentMode === 'word') {
    setIsPlayingAudio(true)
    if (currentWordData?.audio) {
      await playAudio(currentWordData.audio)  // Use API audio file
    } else {
      await speakWord(currentText, currentLanguage)  // Use text-to-speech
    }
    setIsPlayingAudio(false)
  }
  
  // SENTENCE MODE: Read the entire sentence aloud
  if (currentMode === 'sentence') {
    setIsPlayingAudio(true)
    await speakWord(currentText, currentLanguage)
    setIsPlayingAudio(false)
  }
  
  loadContent()  // Load the next word/sentence/paragraph
}
```

#### Text Rendering with Highlighting

```jsx
const renderText = () => {
  return text.split('').map((char, index) => {
    let className = 'char'
    
    if (index < currentIndex) {
      className += ' correct'    // Already typed correctly - GREEN
    } else if (index === currentIndex) {
      className += ' current'    // Current character - HIGHLIGHTED
    } else {
      className += ' pending'    // Not yet reached - GRAY
    }

    // Replace space with non-breaking space for visibility
    const displayChar = char === ' ' ? '\u00A0' : char

    return (
      <span key={index} className={className}>
        {displayChar}
      </span>
    )
  })
}
```

**Visual Representation:**
```
Text: "hello"
User has typed: "hel"
currentIndex: 3

h   e   l   l   o
↑   ↑   ↑   ↑   ↑
✓   ✓   ✓   ●   ○
green green green current pending
```

---

## API Service

The `api.js` file handles all data and external API interactions.

### Data Sources

```javascript
// Built-in word lists (no external API needed)
const englishWords = {
  easy: ['apple', 'book', 'cat', ...],      // ~40 words
  medium: ['beautiful', 'chocolate', ...],   // ~30 words
  hard: ['accommodate', 'bureaucracy', ...]  // ~30 words
}

const germanWords = {
  easy: ['Apfel', 'Buch', 'Katze', ...],
  medium: ['Schmetterling', 'Schokolade', ...],
  hard: ['Geschwindigkeit', 'Sehenswürdigkeit', ...]
}

// Built-in sentences (proverbs, idioms)
const englishSentences = [
  "The quick brown fox jumps over the lazy dog.",
  "Practice makes perfect.",
  ...
]

const germanSentences = [
  "Der schnelle braune Fuchs springt über den faulen Hund.",
  "Übung macht den Meister.",
  ...
]

// Built-in paragraphs
const englishParagraphs = [
  "The sun slowly rose over the mountains...",
  ...
]
```

### Dictionary API Integration

```javascript
export const fetchWordData = async (word, language = 'en') => {
  try {
    // Free Dictionary API endpoint
    const langCode = language === 'de' ? 'de' : 'en'
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/${langCode}/${word.toLowerCase()}`
    )
    
    if (!response.ok) {
      return { word, audio: null, definition: null }
    }
    
    const data = await response.json()
    
    // Extract audio URL from response
    // API returns: { phonetics: [{ audio: "https://..." }] }
    let audioUrl = null
    if (data[0]?.phonetics) {
      for (const phonetic of data[0].phonetics) {
        if (phonetic.audio) {
          audioUrl = phonetic.audio
          break
        }
      }
    }
    
    // Extract definition
    let definition = data[0]?.meanings?.[0]?.definitions?.[0]?.definition
    
    return { word, audio: audioUrl, definition }
  } catch (error) {
    return { word, audio: null, definition: null }
  }
}
```

### Audio Playback Functions

```javascript
// Play audio from URL (returns Promise)
export const playAudio = (audioUrl) => {
  return new Promise((resolve) => {
    if (audioUrl) {
      const audio = new Audio(audioUrl)
      audio.onended = () => resolve()   // Resolve when audio finishes
      audio.onerror = () => resolve()   // Resolve on error too
      audio.play().catch(() => resolve())
    } else {
      resolve()
    }
  })
}

// Text-to-Speech using Web Speech API
export const speakWord = (word, language = 'en') => {
  return new Promise((resolve) => {
    if ('speechSynthesis' in window && word) {
      speechSynthesis.cancel()  // Stop any current speech
      
      setTimeout(() => {
        const utterance = new SpeechSynthesisUtterance(word)
        utterance.lang = language === 'de' ? 'de-DE' : 'en-US'
        utterance.rate = 0.8  // Slightly slower for clarity
        
        utterance.onend = () => resolve()
        utterance.onerror = () => resolve()
        
        speechSynthesis.speak(utterance)
      }, 100)  // Small delay after cancel
    } else {
      resolve()
    }
  })
}
```

---

## Key React Concepts Used

### 1. useState - Managing Component State

```jsx
// Basic usage
const [value, setValue] = useState(initialValue)

// Examples from this project:
const [mode, setMode] = useState('word')
const [isLoading, setIsLoading] = useState(true)
const [stats, setStats] = useState({ correctChars: 0, totalChars: 0 })
```

### 2. useEffect - Side Effects

```jsx
// Runs when dependencies change
useEffect(() => {
  loadContent()  // Load new content when mode/language changes
}, [loadContent])

// loadContent is in the dependency array, so this runs when it changes
```

### 3. useCallback - Memoizing Functions

```jsx
// Without useCallback, loadContent would be recreated every render
// This would cause the useEffect to run every render!
const loadContent = useCallback(async () => {
  // ... function body
}, [mode, language])  // Only recreate when these change
```

### 4. useRef - Accessing DOM Elements

```jsx
const inputRef = useRef(null)

// In JSX:
<input ref={inputRef} ... />

// Later, access the DOM element:
inputRef.current?.focus()
```

### 5. Props - Passing Data Down

```jsx
// Parent passes props
<TypingPractice 
  mode={mode}           // Data prop
  language={language}   // Data prop
  updateStats={updateStats}  // Function prop (callback)
/>

// Child receives props
function TypingPractice({ mode, language, updateStats }) {
  // Can use mode and language directly
  // Can call updateStats() to send data back to parent
}
```

### 6. Async/Await in Event Handlers

```jsx
const handleComplete = async () => {
  // Wait for audio to finish before continuing
  await playAudio(audioUrl)
  
  // This runs AFTER audio is done
  loadContent()
}
```

---

## Styling Architecture

### CSS Custom Properties (Variables)

```css
:root {
  /* Colors */
  --bg-primary: #0a0a0f;
  --accent-primary: #6366f1;
  --accent-success: #10b981;
  
  /* Typography */
  --font-mono: 'JetBrains Mono', monospace;
  --font-sans: 'Outfit', sans-serif;
  
  /* Shadows */
  --shadow-glow: 0 0 40px rgba(99, 102, 241, 0.3);
  
  /* Spacing */
  --radius-md: 12px;
}

/* Usage */
.button {
  background: var(--accent-primary);
  font-family: var(--font-sans);
  border-radius: var(--radius-md);
}
```

### Animation Examples

```css
/* Floating orbs in background */
@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(-20px, 20px) scale(0.95); }
}

/* Pulsing current character */
@keyframes pulse {
  0%, 100% { background: rgba(99, 102, 241, 0.3); }
  50% { background: rgba(99, 102, 241, 0.5); }
}

/* Glowing keyboard key */
@keyframes glow {
  0%, 100% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.4); }
  50% { box-shadow: 0 0 40px rgba(99, 102, 241, 0.6); }
}
```

---

## How Features Work

### Feature 1: Real-time Character Highlighting

```
1. User types 'h'
2. handleInputChange gets called with event
3. Extract last character: 'h'
4. Get expected character: text[currentIndex] = 'h'
5. Compare: 'h' === 'h' → correct!
6. Increment currentIndex: 0 → 1
7. React re-renders
8. renderText() runs again
9. Character at index 0 now has class 'correct' (green)
10. Character at index 1 now has class 'current' (highlighted)
```

### Feature 2: Case Insensitivity (English only)

```javascript
// User types 'T' but expected is 't'

if (language === 'en') {
  // 'T'.toLowerCase() === 't'.toLowerCase()
  // 't' === 't' → true!
  isCorrect = newChar.toLowerCase() === expectedChar.toLowerCase()
} else {
  // German: 'T' === 't' → false!
  isCorrect = newChar === expectedChar
}
```

### Feature 3: Audio After Completion

```
1. User finishes typing last character
2. currentIndex + 1 >= text.length → true
3. setTimeout calls handleComplete after 300ms
4. handleComplete:
   a. Capture current text value
   b. Set isPlayingAudio = true
   c. If word mode: await playAudio() or await speakWord()
   d. If sentence mode: await speakWord()
   e. Set isPlayingAudio = false
   f. Call loadContent() for next item
```

### Feature 4: Keyboard Shortcuts

```javascript
const handleKeyDown = (e) => {
  if (e.key === 'Tab') {
    e.preventDefault()        // Don't change focus
    setShowHint(!showHint)    // Toggle hint visibility
  }
  
  if (e.key === 'Escape') {
    e.preventDefault()
    loadContent()             // Skip to next
  }
  
  if (e.key === 'Enter' && currentIndex >= text.length) {
    e.preventDefault()
    handleComplete()          // Manually trigger completion
  }
}
```

---

## Summary

```
┌─────────────────────────────────────────────────────────────┐
│                    SpellMaster Architecture                  │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌─────────┐     ┌─────────┐     ┌──────────────────────┐   │
│  │ App.jsx │────►│ Props   │────►│  TypingPractice.jsx  │   │
│  │ (State) │     │ (Data)  │     │  (Core Logic)        │   │
│  └─────────┘     └─────────┘     └──────────────────────┘   │
│       │                                    │                 │
│       │                                    ▼                 │
│       │                          ┌──────────────────────┐   │
│       │                          │      api.js          │   │
│       │                          │  • Word lists        │   │
│       │                          │  • Dictionary API    │   │
│       │                          │  • Audio playback    │   │
│       │                          └──────────────────────┘   │
│       │                                                      │
│       ▼                                                      │
│  ┌─────────┐                                                │
│  │ App.css │  Styling with CSS Variables & Animations       │
│  └─────────┘                                                │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### Key Takeaways:

1. **State flows down** through props from App to child components
2. **Events flow up** through callback functions (updateStats)
3. **useCallback** prevents unnecessary re-renders
4. **async/await** allows waiting for audio to complete
5. **CSS variables** make theming consistent and maintainable
6. **Web APIs** (Speech Synthesis, Audio) enhance user experience

---

## Running the Project

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open http://localhost:5173 in your browser to use the app!

