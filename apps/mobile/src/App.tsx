import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { useTheme } from './context/ThemeContext'
import './App.css'

import Home from './pages/Home'
import Fatwas from './pages/Fatwas'
import FatwaDetails from './pages/FatwaDetails'
import AskMufti from './pages/AskMufti'
import Videos from './pages/Videos'
import About from './pages/About'

const navigation = [
  { path: '/', label: 'Home', icon: '⌂', end: true },
  { path: '/fatwas', label: 'Fatwaalee', icon: '▤' },
  { path: '/ask', label: 'Muftii Gaafadhu', icon: '✎' },
  { path: '/videos', label: 'You Tube', icon: '▶' },
  { path: '/about', label: 'Seenaa', icon: 'ⓘ' },
]

function AppContent() {
  const { isDark, setTheme } = useTheme()

  return (
    <>
      <header className="app-header">
        <div className="app-header-brand">
          <h1>Al-Fataawaa</h1>
          <p>Dr. Jibriil Qamar</p>
        </div>

        <button
          type="button"
          className="theme-button"
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Light mode' : 'Dark mode'}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
      </header>

      <main className="mobile-app-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fatwas" element={<Fatwas />} />
          <Route path="/fatwas/:slug" element={<FatwaDetails />} />
          <Route path="/ask" element={<AskMufti />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <nav className="bottom-navigation">
        {navigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              `bottom-nav-item ${isActive ? 'active' : ''}`
            }
          >
            <span className="bottom-nav-icon">{item.icon}</span>
            <span className="bottom-nav-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App
