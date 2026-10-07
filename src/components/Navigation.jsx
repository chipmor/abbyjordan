import { Link, useLocation } from 'react-router-dom'

function Navigation() {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-logo">A & J</div>
        <ul className="nav-menu">
          <li>
            <Link to="/" className={isActive('/') ? 'nav-link active' : 'nav-link'}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/rsvp" className={isActive('/rsvp') ? 'nav-link active' : 'nav-link'}>
              RSVP
            </Link>
          </li>
          <li>
            <Link to="/details" className={isActive('/details') ? 'nav-link active' : 'nav-link'}>
              Event Details
            </Link>
          </li>
          <li>
            <Link to="/registry" className={isActive('/registry') ? 'nav-link active' : 'nav-link'}>
              Registry
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
