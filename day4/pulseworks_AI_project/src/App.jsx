import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import Tasks from './pages/Tasks.jsx'
import Analytics from './pages/Analytics.jsx'
import Settings from './pages/Settings.jsx'
import './App.css'

function Workspace() {
  const location = useLocation()
  const pageName = location.pathname === '/analytics'
    ? 'Analytics'
    : location.pathname === '/settings' ? 'Settings' : 'Tasks'

  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <div className="topbar"><span>Workspace <i>/</i> {pageName}</span><div className="topbar-actions"><button type="button" aria-label="Search">⌕</button><button type="button" aria-label="Notifications">♧<span className="notification-dot"></span></button><div className="avatar top-avatar">JD</div></div></div>
        <Routes>
          <Route path="/" element={<Tasks />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Workspace />
      </BrowserRouter>
    </ErrorBoundary>
  )
}