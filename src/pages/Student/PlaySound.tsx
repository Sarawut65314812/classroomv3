import { useState, useEffect } from 'react'
import { getSoundPairs } from '../../services/storage'
import { audioManager } from '../../utils/audio'
import './PlaySound.css'

interface SoundPair {
  id: number
  image: string
  sound: string
  name: string
}

function PlaySound() {
  const [started, setStarted] = useState(false)
  const [pairs, setPairs] = useState<SoundPair[]>([])
  const [currentSound, setCurrentSound] = useState<SoundPair | null>(null)
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [matchedPairs, setMatchedPairs] = useState<number[]>([])
  const [score, setScore] = useState(0)
  const [completed, setCompleted] = useState(false)
  const [isMusicPlaying, setIsMusicPlaying] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  useEffect(() => {
    if (started) {
      audioManager.playBackgroundMusic()
    } else {
      audioManager.pauseBackgroundMusic()
    }

    return () => {
      audioManager.pauseBackgroundMusic()
    }
  }, [started])

  const loadData = () => {
    const soundPairs = getSoundPairs()
    if (soundPairs.length > 0) {
      setPairs(soundPairs)
    } else {
      // Demo data
      const demoData: SoundPair[] = [
        { id: 1, image: '🐶', sound: 'dog', name: 'สุนัข' },
        { id: 2, image: '🐱', sound: 'cat', name: 'แมว' },
        { id: 3, image: '🐮', sound: 'cow', name: 'วัว' },
        { id: 4, image: '🐷', sound: 'pig', name: 'หมู' }
      ]
      setPairs(demoData)
    }
  }

  const handleStart = () => {
    setStarted(true)
    setScore(0)
    setMatchedPairs([])
    setCompleted(false)
    setCurrentSound(null)
    setSelectedImage(null)
    setTimeout(() => {
      playNextSound([])
    }, 300)
    audioManager.playClick()
  }

  const playNextSound = (currentMatched: number[] = matchedPairs) => {
    const unmatched = pairs.filter(p => !currentMatched.includes(p.id))
    if (unmatched.length === 0) {
      setCompleted(true)
      audioManager.playEndgame()
      return
    }
    
    const randomPair = unmatched[Math.floor(Math.random() * unmatched.length)]
    setCurrentSound(randomPair)
    setSelectedImage(null)
    
    // Play sound file
    setTimeout(() => {
      playSound(randomPair.sound)
    }, 500)
  }

  const playSound = (soundFile: string) => {
    try {
      const audio = new Audio(`/sounds/${soundFile}.mp3`)
      audio.volume = 0.7
      audio.play().catch(err => {
        console.error('Error playing sound:', err)
      })
    } catch (err) {
      console.error('Error loading sound:', err)
    }
  }

  const speakText = (text: string) => {
    // Removed - no speech synthesis needed
  }

  const handleImageSelect = (pairId: number) => {
    if (matchedPairs.includes(pairId)) return
    
    setSelectedImage(pairId)
    
    if (currentSound && currentSound.id === pairId) {
      // Correct match
      audioManager.playCorrect()
      setScore(prev => prev + 10)
      const newMatched = [...matchedPairs, pairId]
      setMatchedPairs(newMatched)
      
      setTimeout(() => {
        if (newMatched.length === pairs.length) {
          setCompleted(true)
          audioManager.playEndgame()
        } else {
          playNextSound(newMatched)
        }
      }, 800)
    } else {
      // Wrong match
      audioManager.playFail()
      setScore(prev => Math.max(0, prev - 2))
      
      setTimeout(() => {
        setSelectedImage(null)
      }, 800)
    }
  }

  const replaySound = () => {
    if (currentSound) {
      audioManager.playClick()
      setTimeout(() => {
        playSound(currentSound.sound)
      }, 300)
    }
  }

  const toggleMusic = () => {
    const isPlaying = audioManager.toggleBackgroundMusic()
    setIsMusicPlaying(isPlaying)
    audioManager.playClick()
  }

  if (!started) {
    return (
      <div className="sound-setup">
        <div className="setup-header">
          <h1>🔊 เกมจับคู่เสียง</h1>
          <button className="back-btn" onClick={() => window.history.back()}>
            ← กลับ
          </button>
        </div>

        <div className="setup-container">
          <div className="setup-card">
            <h2>วิธีเล่น</h2>
            <div className="instructions">
              <div className="instruction-item">
                <span className="step-number">1</span>
                <p>ฟังเสียงที่เล่นให้</p>
              </div>
              <div className="instruction-item">
                <span className="step-number">2</span>
                <p>กดรูปภาพที่ตรงกับเสียง</p>
              </div>
              <div className="instruction-item">
                <span className="step-number">3</span>
                <p>จับคู่ให้ครบทุกคู่</p>
              </div>
            </div>

            {pairs.length === 0 ? (
              <div className="no-data-message">
                <div className="no-data-icon">🔇</div>
                <h2>ยังไม่มีข้อมูล</h2>
                <p>กรุณาให้ครูเพิ่มคู่เสียงก่อนเล่น</p>
                <p>ไปที่ "จัดการห้องเรียน" → "จัดการเสียง"</p>
              </div>
            ) : (
              <button className="start-btn" onClick={handleStart}>
                🎮 เริ่มเล่น!
              </button>
            )}
          </div>

          <div className="mascot">
            <div className="mascot-avatar">🦊</div>
            <div className="mascot-speech">ฟังเสียงแล้วจับคู่นะ!</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="play-sound-page">
      <div className="sound-game-header">
        <div className="header-left">
          <h1>🔊 จับคู่เสียง</h1>
          <div className="score-display">
            คะแนน: <span className="score-number">{score}</span>
          </div>
        </div>
        <div className="header-actions">
          <button className="music-btn" onClick={toggleMusic}>
            {isMusicPlaying ? '🔊' : '🔇'}
          </button>
          <button className="back-btn" onClick={() => setStarted(false)}>
            ← เริ่มใหม่
          </button>
        </div>
      </div>

      <div className="sound-game-content">
        {/* Sound Player */}
        <div className="sound-player-section">
          <div className="sound-player">
            <div className="sound-icon">🔊</div>
            {currentSound && (
              <div className="sound-info">
                <button className="replay-btn" onClick={replaySound}>
                  🔄 ฟังเสียง
                </button>
              </div>
            )}
          </div>
          <div className="progress-info">
            จับคู่แล้ว: {matchedPairs.length} / {pairs.length}
          </div>
        </div>

        {/* Image Grid */}
        <div className="images-grid">
          {pairs.map(pair => {
            const isMatched = matchedPairs.includes(pair.id)
            const isSelected = selectedImage === pair.id
            const isCorrect = isSelected && currentSound?.id === pair.id
            const isWrong = isSelected && currentSound?.id !== pair.id

            return (
              <button
                key={pair.id}
                className={`image-card ${isMatched ? 'matched' : ''} ${isSelected ? 'selected' : ''} ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
                onClick={() => handleImageSelect(pair.id)}
                disabled={isMatched}
              >
                <div className="image-content">{pair.image}</div>
                <div className="image-name">{pair.name}</div>
                {isMatched && <div className="check-mark">✓</div>}
              </button>
            )
          })}
        </div>
      </div>

      {/* Completion Modal */}
      {completed && (
        <div className="completion-overlay">
          <div className="completion-modal">
            <div className="completion-icon">🎉</div>
            <h2>ยินดีด้วย!</h2>
            <div className="completion-score">
              <span className="score-value">{score}</span>
              <span className="score-unit">คะแนน</span>
            </div>
            <button className="play-again-btn" onClick={handleStart}>
              เล่นอีกครั้ง
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default PlaySound
