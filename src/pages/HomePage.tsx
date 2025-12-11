import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getGames, GameConfig } from '../services/storage'

function HomePage() {
  const [games, setGames] = useState<GameConfig[]>([])

  useEffect(() => {
    // ตรวจสอบว่ามีเกมครบ 7 เกมหรือยัง ถ้าไม่ครบให้รีเซ็ต
    const allGames = getGames()
    if (allGames.length < 7) {
      localStorage.removeItem('classroom_games')
      window.location.reload()
      return
    }
    setGames(allGames.filter(g => g.enabled).sort((a, b) => a.order - b.order))
  }, [])

  return (
    <div className="home-page">
      <Link to="/teacher" className="teacher-link">
        👩‍🏫 จัดการห้องเรียน
      </Link>
      
      <h1 className="home-title">🎨 สตูดิโอห้องเรียนมหาสนุก 🎮</h1>
      
      <div className="game-cards">
        {games.map(game => (
          <Link key={game.id} to={game.path} className="game-card">
            <div className="game-icon">{game.icon}</div>
            <h2>{game.name}</h2>
            <p>{game.description}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default HomePage
