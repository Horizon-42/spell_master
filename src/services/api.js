// API Services for fetching words, sentences, and audio

// English word lists by difficulty
const englishWords = {
  easy: [
    'apple', 'book', 'cat', 'dog', 'egg', 'fish', 'girl', 'hat', 'ice', 'jump',
    'kite', 'lamp', 'moon', 'nest', 'open', 'pen', 'queen', 'rain', 'sun', 'tree',
    'uncle', 'vase', 'water', 'box', 'yellow', 'zebra', 'ball', 'bird', 'cake', 'door',
    'ear', 'flower', 'grass', 'house', 'island', 'juice', 'key', 'lion', 'mouse', 'night'
  ],
  medium: [
    'beautiful', 'chocolate', 'dangerous', 'elephant', 'fantastic', 'gorgeous',
    'helicopter', 'important', 'jealous', 'knowledge', 'language', 'mountain',
    'necessary', 'opportunity', 'particular', 'question', 'restaurant', 'situation',
    'temperature', 'understand', 'vegetable', 'wonderful', 'yesterday', 'adventure',
    'butterfly', 'celebrate', 'different', 'environment', 'friendship', 'happiness'
  ],
  hard: [
    'accommodate', 'bureaucracy', 'consciousness', 'deliberate', 'exaggerate',
    'fahrenheit', 'government', 'hierarchy', 'immediately', 'judgment',
    'kaleidoscope', 'lieutenant', 'mischievous', 'necessary', 'occurrence',
    'phenomenon', 'questionnaire', 'reconnaissance', 'sophisticated', 'tyranny',
    'unanimous', 'vengeance', 'wednesday', 'xylophone', 'yacht', 'zucchini',
    'acquaintance', 'bibliography', 'circumstance', 'entrepreneur'
  ]
}

// German word lists
const germanWords = {
  easy: [
    'Apfel', 'Buch', 'Katze', 'Hund', 'Ei', 'Fisch', 'Mädchen', 'Hut', 'Eis', 'Springen',
    'Drachen', 'Lampe', 'Mond', 'Nest', 'Öffnen', 'Stift', 'Königin', 'Regen', 'Sonne', 'Baum',
    'Onkel', 'Vase', 'Wasser', 'Schachtel', 'Gelb', 'Zebra', 'Ball', 'Vogel', 'Kuchen', 'Tür',
    'Ohr', 'Blume', 'Gras', 'Haus', 'Insel', 'Saft', 'Schlüssel', 'Löwe', 'Maus', 'Nacht'
  ],
  medium: [
    'Schmetterling', 'Schokolade', 'Gefährlich', 'Elefant', 'Fantastisch', 'Wunderschön',
    'Hubschrauber', 'Wichtig', 'Eifersüchtig', 'Wissen', 'Sprache', 'Berg',
    'Notwendig', 'Gelegenheit', 'Besonders', 'Frage', 'Restaurant', 'Situation',
    'Temperatur', 'Verstehen', 'Gemüse', 'Wunderbar', 'Gestern', 'Abenteuer',
    'Geburtstag', 'Feiern', 'Unterschiedlich', 'Umwelt', 'Freundschaft', 'Glück'
  ],
  hard: [
    'Geschwindigkeit', 'Sehenswürdigkeit', 'Verantwortung', 'Unabhängigkeit',
    'Rechtsanwalt', 'Gesundheitswesen', 'Wissenschaftler', 'Gesellschaft',
    'Schwierigkeiten', 'Wirtschaftskrise', 'Umweltverschmutzung', 'Kommunikation',
    'Lebensversicherung', 'Weltanschauung', 'Streichholzschachtel', 'Arbeitslosigkeit',
    'Bundesregierung', 'Gleichberechtigung', 'Naturwissenschaft', 'Verkehrszeichen'
  ]
}

// English sentences for practice
const englishSentences = [
  "The quick brown fox jumps over the lazy dog.",
  "She sells seashells by the seashore.",
  "How much wood would a woodchuck chuck if a woodchuck could chuck wood?",
  "Peter Piper picked a peck of pickled peppers.",
  "A journey of a thousand miles begins with a single step.",
  "To be or not to be, that is the question.",
  "All that glitters is not gold.",
  "Actions speak louder than words.",
  "Practice makes perfect.",
  "The early bird catches the worm.",
  "Where there's a will, there's a way.",
  "Better late than never.",
  "Don't judge a book by its cover.",
  "Every cloud has a silver lining.",
  "Knowledge is power.",
  "Time flies when you're having fun.",
  "Two wrongs don't make a right.",
  "When in Rome, do as the Romans do.",
  "The pen is mightier than the sword.",
  "Fortune favors the bold."
]

// German sentences for practice
const germanSentences = [
  "Der schnelle braune Fuchs springt über den faulen Hund.",
  "Übung macht den Meister.",
  "Wer anderen eine Grube gräbt, fällt selbst hinein.",
  "Morgenstund hat Gold im Mund.",
  "Ohne Fleiß kein Preis.",
  "Aller Anfang ist schwer.",
  "Der frühe Vogel fängt den Wurm.",
  "Lieber spät als nie.",
  "Ende gut, alles gut.",
  "Wo ein Wille ist, ist auch ein Weg.",
  "Wissen ist Macht.",
  "Die Zeit vergeht wie im Flug.",
  "Stille Wasser sind tief.",
  "Der Apfel fällt nicht weit vom Stamm.",
  "Viele Köche verderben den Brei.",
  "Hochmut kommt vor dem Fall.",
  "Lügen haben kurze Beine.",
  "Reden ist Silber, Schweigen ist Gold.",
  "In der Kürze liegt die Würze.",
  "Wer wagt, gewinnt."
]

// English paragraphs for practice
const englishParagraphs = [
  "The sun slowly rose over the mountains, casting a golden glow across the peaceful valley. Birds began their morning chorus as the first rays of light touched the dew-covered grass. It was the beginning of a beautiful new day.",
  
  "Technology has transformed the way we live and work. From smartphones to artificial intelligence, innovations continue to reshape our world. The pace of change is accelerating, bringing both opportunities and challenges for society.",
  
  "Reading is one of the most valuable skills a person can develop. It opens doors to new worlds, ideas, and perspectives. Through books, we can travel through time, explore distant lands, and understand different cultures without leaving our homes.",
  
  "The ocean covers more than seventy percent of Earth's surface. Its depths remain largely unexplored, hiding countless mysteries and undiscovered species. Scientists believe there is more to learn about the ocean than outer space.",
  
  "Learning a new language is like opening a window to another culture. It requires patience, practice, and persistence. But the rewards are immense: new friendships, career opportunities, and a deeper understanding of the world around us."
]

// German paragraphs for practice
const germanParagraphs = [
  "Die Sonne ging langsam über den Bergen auf und warf einen goldenen Schein über das friedliche Tal. Vögel begannen ihren Morgenchor, als die ersten Lichtstrahlen das taubedeckte Gras berührten. Es war der Beginn eines wunderschönen neuen Tages.",
  
  "Technologie hat die Art und Weise verändert, wie wir leben und arbeiten. Von Smartphones bis künstliche Intelligenz, Innovationen gestalten unsere Welt neu. Das Tempo des Wandels beschleunigt sich und bringt sowohl Chancen als auch Herausforderungen.",
  
  "Lesen ist eine der wertvollsten Fähigkeiten, die ein Mensch entwickeln kann. Es öffnet Türen zu neuen Welten, Ideen und Perspektiven. Durch Bücher können wir durch die Zeit reisen und verschiedene Kulturen verstehen.",
  
  "Der Ozean bedeckt mehr als siebzig Prozent der Erdoberfläche. Seine Tiefen sind größtenteils unerforscht und verbergen unzählige Geheimnisse. Wissenschaftler glauben, dass es über den Ozean mehr zu lernen gibt als über das Weltall.",
  
  "Eine neue Sprache zu lernen ist wie ein Fenster zu einer anderen Kultur zu öffnen. Es erfordert Geduld, Übung und Ausdauer. Aber die Belohnungen sind immens: neue Freundschaften und ein tieferes Verständnis der Welt um uns herum."
]

// Get random item from array
const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)]

// Get random words
export const getWords = (language, count = 5) => {
  const wordList = language === 'de' ? germanWords : englishWords
  const allWords = [...wordList.easy, ...wordList.medium, ...wordList.hard]
  const words = []
  for (let i = 0; i < count; i++) {
    words.push(getRandomItem(allWords))
  }
  return words
}

// Get random sentence
export const getSentence = (language) => {
  const sentences = language === 'de' ? germanSentences : englishSentences
  return getRandomItem(sentences)
}

// Get random paragraph
export const getParagraph = (language) => {
  const paragraphs = language === 'de' ? germanParagraphs : englishParagraphs
  return getRandomItem(paragraphs)
}

// Fetch word definition and audio from Free Dictionary API
export const fetchWordData = async (word, language = 'en') => {
  try {
    const langCode = language === 'de' ? 'de' : 'en'
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/${langCode}/${word.toLowerCase()}`)
    
    if (!response.ok) {
      return { word, audio: null, definition: null }
    }
    
    const data = await response.json()
    
    if (data && data[0]) {
      const entry = data[0]
      let audioUrl = null
      
      // Find audio URL
      if (entry.phonetics) {
        for (const phonetic of entry.phonetics) {
          if (phonetic.audio) {
            audioUrl = phonetic.audio
            break
          }
        }
      }
      
      // Get definition
      let definition = null
      if (entry.meanings && entry.meanings[0] && entry.meanings[0].definitions) {
        definition = entry.meanings[0].definitions[0].definition
      }
      
      return { word, audio: audioUrl, definition }
    }
    
    return { word, audio: null, definition: null }
  } catch (error) {
    console.error('Error fetching word data:', error)
    return { word, audio: null, definition: null }
  }
}

// Play audio for a word - returns a Promise that resolves when audio ends
export const playAudio = (audioUrl) => {
  return new Promise((resolve) => {
    if (audioUrl) {
      const audio = new Audio(audioUrl)
      audio.onended = () => resolve()
      audio.onerror = () => resolve()
      audio.play().catch(err => {
        console.log('Audio playback error:', err)
        resolve()
      })
    } else {
      resolve()
    }
  })
}

// Use Web Speech API as fallback for pronunciation - returns a Promise
export const speakWord = (word, language = 'en') => {
  return new Promise((resolve) => {
    if ('speechSynthesis' in window && word) {
      // Cancel any ongoing speech
      speechSynthesis.cancel()
      
      // Small delay to ensure cancel completes
      setTimeout(() => {
        const utterance = new SpeechSynthesisUtterance(word)
        utterance.lang = language === 'de' ? 'de-DE' : 'en-US'
        utterance.rate = 0.8
        
        utterance.onend = () => {
          console.log('Speech ended:', word.substring(0, 30) + '...')
          resolve()
        }
        utterance.onerror = (e) => {
          console.log('Speech error:', e)
          resolve()
        }
        
        console.log('Speaking:', word.substring(0, 30) + '...')
        speechSynthesis.speak(utterance)
        
        // Fallback timeout in case onend doesn't fire (some browsers)
        const estimatedDuration = Math.max(2000, word.length * 80)
        setTimeout(() => {
          if (speechSynthesis.speaking) {
            // Still speaking, let it continue
          } else {
            resolve()
          }
        }, estimatedDuration)
      }, 100)
    } else {
      resolve()
    }
  })
}

