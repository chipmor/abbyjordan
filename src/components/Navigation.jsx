import { Link, useLocation } from 'react-router-dom'
import styles from './Navigation.module.css'

function Navigation() {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className={styles.navigation}>
      <div className={styles.navContainer}>
        <div className={styles.navLogo}>A & J</div>
        <ul className={styles.navMenu}>
          <li>
            <Link to="/" className={isActive('/') ? `${styles.navLink} ${styles.active}` : styles.navLink}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/rsvp" className={isActive('/rsvp') ? `${styles.navLink} ${styles.active}` : styles.navLink}>
              RSVP
            </Link>
          </li>
          <li>
            <div className={`${styles.navLink} ${styles.disabled}`} title="Coming soon">
              Event Details
            </div>
          </li>
          <li>
            <div className={`${styles.navLink} ${styles.disabled}`} title="Coming soon">
              Registry
            </div>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
