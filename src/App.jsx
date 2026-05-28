import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import AboutUs from './pages/AboutUs'

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          React + Vite + Tailwind
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Edit <code className="bg-gray-200 px-2 py-1 rounded text-sm">src/App.jsx</code> and save to get started.
        </p>
        <Link to="/about" className="text-blue-600 hover:text-blue-800 font-medium underline">
          About Us →
        </Link>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
