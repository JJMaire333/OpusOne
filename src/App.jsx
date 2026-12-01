import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Gate from './pages/Gate.jsx'
import Admin from './pages/Admin.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/g/:slug" element={<Gate />} />
      <Route path="/admin/*" element={<Admin />} />
      <Route path="*" element={<div className="wrap"><p>Not found. <Link to="/">Home</Link></p></div>} />
    </Routes>
  )
}
