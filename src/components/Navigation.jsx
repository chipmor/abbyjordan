import { Link, useLocation } from 'react-router-dom'
import styles from './Navigation.module.css'

const LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Schedule', path: '/details' },
  { label: 'Wedding Party', path: '/wedding-party' },
  { label: 'Travel', path: '/travel' },
  { label: 'Gallery', path: '/gallery' },
]

function Navigation() {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className={styles.navigation}>
      <div className={styles.navContainer}>
        <div className={styles.navLogo}>Abby &amp; Jordan</div>
        <ul className={styles.navMenu}>
          {LINKS.map(({ label, path }) => (
            <li key={path}>
              <Link to={path} className={isActive(path) ? `${styles.navLink} ${styles.active}` : styles.navLink}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
