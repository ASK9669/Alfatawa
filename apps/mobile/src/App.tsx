import { useEffect } from 'react'
import { App as CapacitorApp } from '@capacitor/app'
import { Capacitor } from '@capacitor/core'
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useLocation,
  useNavigate,
} from 'react-router-dom'
import { useTheme } from './context/ThemeContext'
import { useLanguage, type TranslationKey } from './context/LanguageContext'
import './App.css'

import Home from './pages/Home'
import Fatwas from './pages/Fatwas'
import FatwaDetails from './pages/FatwaDetails'
import AskMufti from './pages/AskMufti'
import Videos from './pages/Videos'
import About from './pages/About'
import { getAppRouteFromUrl } from './services/shareLinks'

const navigation: Array<{
  path: string
  label: TranslationKey
  icon: string
  end?: boolean
}> = [
  { path: '/', label: 'home', icon: '🏠', end: true },
  { path: '/fatwas', label: 'fatwas', icon: '📖' },
  { path: '/ask', label: 'askMufti', icon: '❓' },
  { path: '/videos', label: 'videos', icon: '▶' },
  { path: '/about', label: 'about', icon: '👤' },
]

function AppContent() {
  const { isDark, setTheme } = useTheme()
  const { language, setLanguage, t } = useLanguage()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (Capacitor.getPlatform() !== 'android') return

    let isActive = true
    let removeListener: (() => Promise<void>) | undefined

    void CapacitorApp.addListener('backButton', ({ canGoBack }) => {
      if (canGoBack) {
        navigate(-1)
      } else {
        void CapacitorApp.exitApp()
      }
    })
      .then((listener) => {
        if (isActive) {
          removeListener = () => listener.remove()
        } else {
          void listener.remove()
        }
      })
      .catch((error: unknown) => {
        console.error('Failed to register Android back button listener:', error)
      })

    return () => {
      isActive = false
      if (removeListener) {
        void removeListener().catch((error: unknown) => {
          console.error('Failed to remove Android back button listener:', error)
        })
      }
    }
  }, [navigate])

  useEffect(() => {
    if (Capacitor.getPlatform() !== 'android') return

    let isActive = true
    let removeListener: (() => Promise<void>) | undefined
    const openWebsiteLink = (url: string) => {
      const path = getAppRouteFromUrl(url)
      if (path) navigate(path, { replace: true })
    }

    void CapacitorApp.addListener('appUrlOpen', ({ url }) => {
      openWebsiteLink(url)
    })
      .then((listener) => {
        if (isActive) {
          removeListener = () => listener.remove()
        } else {
          void listener.remove()
        }
      })
      .catch((error: unknown) => {
        console.error('Failed to register app link listener:', error)
      })

    void CapacitorApp.getLaunchUrl()
      .then((launch) => {
        if (isActive && launch?.url) openWebsiteLink(launch.url)
      })
      .catch((error: unknown) => {
        console.error('Failed to read the app launch URL:', error)
      })

    return () => {
      isActive = false
      if (removeListener) {
        void removeListener().catch((error: unknown) => {
          console.error('Failed to remove app link listener:', error)
        })
      }
    }
  }, [navigate])

  return (
    <>
      <header className="app-header">
        <div className="app-header-brand">
          <h1>{t('appTitle')}</h1>
          <p>{t('appSubtitle')}</p>
        </div>

        <div className="app-header-actions">
          <div className="language-switcher">
            <button
              type="button"
              className="language-button"
              onClick={() =>
                setLanguage(language === 'arabic' ? 'oromo' : 'arabic')
              }
              aria-label={
                language === 'arabic' ? t('switchToOromo') : t('switchToArabic')
              }
              title={
                language === 'arabic' ? t('switchToOromo') : t('switchToArabic')
              }
            >
              <span className="language-button-icon" aria-hidden="true">
                🌐
              </span>
              <p className="language-code" lang="en" dir="ltr">
                {language === 'arabic' ? 'Ar' : 'Or'}
              </p>
            </button>
          </div>

          <button
            type="button"
            className="theme-button"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            aria-label={isDark ? t('lightMode') : t('darkMode')}
            title={isDark ? t('lightModeTitle') : t('darkModeTitle')}
          >
            {isDark ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      <main className="mobile-app-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fatwas" element={<Fatwas />} />
          <Route path="/fatwas/:slug" element={<FatwaDetails />} />
          <Route path="/ask" element={<AskMufti />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/youtube/:programSlug/:episodeNumber?" element={<Videos />} />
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
              `bottom-nav-item ${
                isActive ||
                (item.path === '/videos' &&
                  location.pathname.startsWith('/youtube'))
                  ? 'active'
                  : ''
              }`
            }
          >
            <span
              className={`bottom-nav-icon ${item.path === '/videos' ? 'youtube-icon' : ''}`}
            >
              {item.icon}
            </span>
            <span className="bottom-nav-label">
              {t(item.label)}
            </span>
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
