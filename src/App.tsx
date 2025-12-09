import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import PlayColoring from './pages/Student/PlayColoring'
import PlayPuzzle from './pages/Student/PlayPuzzle'
import PlayMatching from './pages/Student/PlayMatching'
import PlayBeads from './pages/Student/PlayBeads'
import PlayShadow from './pages/Student/PlayShadow'
import PlayCategory from './pages/Student/PlayCategory'
import PlaySound from './pages/Student/PlaySound'
import Dashboard from './pages/Teacher/Dashboard'
import ManageMatching from './pages/Teacher/ManageMatching'
import ManageShadow from './pages/Teacher/ManageShadow'
import ManagePuzzle from './pages/Teacher/ManagePuzzle'
import ManageCategory from './pages/Teacher/ManageCategory'
import StudentEvaluation from './pages/Teacher/StudentEvaluation'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/coloring" element={<PlayColoring />} />
        <Route path="/puzzle" element={<PlayPuzzle />} />
        <Route path="/matching" element={<PlayMatching />} />
        <Route path="/beads" element={<PlayBeads />} />
        <Route path="/shadow" element={<PlayShadow />} />
        <Route path="/category" element={<PlayCategory />} />
        <Route path="/sound" element={<PlaySound />} />
        <Route path="/teacher" element={<Dashboard />} />
        <Route path="/teacher/matching" element={<ManageMatching />} />
        <Route path="/teacher/shadow" element={<ManageShadow />} />
        <Route path="/teacher/puzzle" element={<ManagePuzzle />} />
        <Route path="/teacher/category" element={<ManageCategory />} />
        <Route path="/teacher/evaluation" element={<StudentEvaluation />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
