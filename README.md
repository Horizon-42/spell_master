# SpellMaster - Spelling Practice App

A beautiful React application for practicing English and German spelling through typing exercises.

![SpellMaster](https://img.shields.io/badge/SpellMaster-Typing%20Practice-6366f1)

## Features

### 🎯 Practice Modes
- **Word Mode**: Practice typing individual words with audio pronunciation and definitions
- **Sentence Mode**: Type complete sentences to improve spelling and speed
- **Paragraph Mode**: Challenge yourself with longer text passages

### 🌍 Language Support
- **English (🇬🇧)**: Full support with dictionary API for audio and definitions
- **German (🇩🇪)**: Full support with text-to-speech pronunciation

### 🔊 Audio Features
- Click "Listen" to hear the pronunciation
- Uses Free Dictionary API for authentic audio
- Falls back to Web Speech API for text-to-speech

### ⌨️ Keyboard Shortcuts
- `Tab` - Show/hide hint (reveals the text you need to type)
- `Esc` - Skip to next word/sentence/paragraph
- `Enter` - Confirm completion and load next

### 📊 Statistics
- Track words completed
- Monitor correct characters
- View accuracy percentage

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # App header with logo
│   ├── LanguageToggle.jsx  # English/German switcher
│   ├── ModeSelector.jsx    # Word/Sentence/Paragraph modes
│   ├── Stats.jsx           # Statistics display
│   └── TypingPractice.jsx  # Main typing interface
├── services/
│   └── api.js              # Word/sentence data and audio APIs
├── App.jsx                 # Main application
├── App.css                 # Styles
└── main.jsx               # Entry point
```

## APIs Used

- **Free Dictionary API** (https://dictionaryapi.dev/): For word definitions and audio pronunciations
- **Web Speech API**: Fallback text-to-speech for pronunciation

## How to Use

1. **Select Language**: Choose between English and German
2. **Select Mode**: Pick Word, Sentence, or Paragraph mode
3. **Start Typing**: Click on the text area and type what you see
4. **Listen**: Click the "Listen" button to hear pronunciation
5. **Track Progress**: Watch your stats improve as you practice!

## Tips for Effective Practice

- Start with Word mode to build vocabulary
- Use the audio feature to learn correct pronunciation
- Press Tab if you need a hint
- Challenge yourself with Paragraph mode for advanced practice
- Practice both English and German to become bilingual!

## Technologies

- React 18
- Vite
- CSS3 with custom properties
- Google Fonts (JetBrains Mono, Outfit)

## License

MIT License - Feel free to use and modify!
