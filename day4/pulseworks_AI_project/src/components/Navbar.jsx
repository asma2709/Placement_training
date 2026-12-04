import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Tasks', icon: '▦' },
  { to: '/analytics', label: 'Analytics', icon: '▥' },
  { to: '/settings', label: 'Settings', icon: '⚙' },
]

export default function Navbar() {
  return (
    <aside className="sidebar">
      <NavLink className="brand" to="/" aria-label="PulseWorks home">
        <span className="brand-mark">P</span>
        <span>pulseworks<span className="brand-ai">.ai</span></span>
      </NavLink>

      <div className="workspace-label">WORKSPACE</div>
      <nav className="nav-links" aria-label="Main navigation">
        {links.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            <span className="nav-icon" aria-hidden="true">{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="help-card">
          <span className="help-sparkle">✦</span>
          <strong>Need a hand?</strong>
          <p>Your AI assistant is ready when you are.</p>
          <button type="button" className="help-button">Ask Pulse AI <span>↗</span></button>
        </div>
        <div className="user-profile">
          <div className="avatar">JD</div>
          <div><strong>Jamie Davis</strong><span>Free plan</span></div>
          <span className="profile-menu">···</span>
        </div>
      </div>
    </aside>
  )
}
