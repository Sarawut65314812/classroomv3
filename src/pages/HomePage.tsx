import { Link } from 'react-router-dom'

function HomePage() {
  // แสดงเฉพาะ 3 เกมหลักบนหน้าแรกตามที่ต้องการ
  const tiles = [
    {
      path: '/coloring',
      icon: '🎨',
      name: 'ระบายสี',
      description: 'สนุกกับการวาดและระบายสีด้วยนิ้ว หรือปากกาสไตลัส'
    },
    {
      path: '/puzzle',
      icon: '🧩',
      name: 'จิ๊กซอว์',
      description: 'ต่อภาพจิ๊กซอว์สนุก ๆ ลากวางชิ้นส่วนให้ถูกที่'
    },
    {
      path: '/category',
      icon: '🗂️',
      name: 'จัดหมวดหมู่',
      description: 'ลากรายการไปจัดเข้าหมวดหมู่ที่ถูกต้อง'
    }
  ]

  return (
    <div className="home-page">
      <Link to="/teacher" className="teacher-link">
        👩‍🏫 จัดการห้องเรียน
      </Link>
      
      <h1 className="home-title">🎨 สตูดิโอห้องเรียนมหาสนุก 🎮</h1>
      
      <div className="game-cards">
        {tiles.map(tile => (
          <Link key={tile.path} to={tile.path} className="game-card">
            <div className="game-icon">{tile.icon}</div>
            <h2>{tile.name}</h2>
            <p>{tile.description}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default HomePage
