import { Link } from 'react-router-dom'

const pages = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Course', path: '/courses' },
  { label: 'Contact', path: '/contact' },
  { label: 'Login', path: '/login' },
  { label: 'Users', path: '/users' },
]

function NavigationButtons() {
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <Link className="site-brand" to="/">Learnly</Link>
      <div className="nav-links">
        {pages.map(({ label, path }) => (
          <Link className="nav-link" key={path} to={path}>
            {label}
          </Link>
        ))}
      </div>
    </nav>
  )
}

export default NavigationButtons
