import { useState, useEffect } from 'react'
import './Mascot.css'

interface MascotProps {
  messages?: string[]
  autoRotate?: boolean
  interval?: number
}

const defaultMessages = [
  'สู้ๆ นะ! 💪',
  'เก่งมากเลย! ⭐',
  'ทำได้ดีแล้ว! 🎉',
  'ลองอีกครั้งสิ! 😊',
  'สนุกไหม? 🎮',
  'เยี่ยมเลย! 👏',
  'อย่าเพิ่งถอดใจนะ! 💖',
  'คุณทำได้! ✨'
]

function Mascot({ messages = defaultMessages, autoRotate = true, interval = 5000 }: MascotProps) {
  const [currentMessage, setCurrentMessage] = useState(messages[0])
  const [isVisible, setIsVisible] = useState(true)
  const [messageIndex, setMessageIndex] = useState(0)

  useEffect(() => {
    if (!autoRotate || messages.length <= 1) return

    const timer = setInterval(() => {
      setMessageIndex((prev) => {
        const next = (prev + 1) % messages.length
        setCurrentMessage(messages[next])
        return next
      })
    }, interval)

    return () => clearInterval(timer)
  }, [messages, autoRotate, interval])

  const handleClick = () => {
    // เปลี่ยนข้อความเมื่อคลิก
    const nextIndex = (messageIndex + 1) % messages.length
    setMessageIndex(nextIndex)
    setCurrentMessage(messages[nextIndex])
  }

  const toggleVisibility = () => {
    setIsVisible(!isVisible)
  }

  if (!isVisible) {
    return (
      <button 
        className="mascot-toggle-btn"
        onClick={toggleVisibility}
        title="แสดงผู้ช่วย"
      >
        🦊
      </button>
    )
  }

  return (
    <div className="mascot-container">
      <div className="mascot-avatar" onClick={handleClick}>
        <div className="mascot-fox">
          <div className="fox-ear fox-ear-left"></div>
          <div className="fox-ear fox-ear-right"></div>
          <div className="fox-face">
            <div className="fox-eyes">
              <div className="fox-eye"></div>
              <div className="fox-eye"></div>
            </div>
            <div className="fox-nose"></div>
            <div className="fox-mouth"></div>
          </div>
        </div>
      </div>
      <div className="mascot-message-bubble">
        <p>{currentMessage}</p>
        <div className="bubble-arrow"></div>
      </div>
      <button 
        className="mascot-close-btn"
        onClick={toggleVisibility}
        title="ซ่อนผู้ช่วย"
      >
        ×
      </button>
    </div>
  )
}

export default Mascot
