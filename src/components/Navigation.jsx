import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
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
  const [menuOpen, setMenuOpen] = useState(false)
  // The slide animation is only enabled while the menu is being opened or
  // closed. Otherwise resizing the window would make the drawer slide in or out.
  const [animating, setAnimating] = useState(false)
  const firstRender = useRef(true)

  const setMenu = (open) => {
    setAnimating(true)
    setMenuOpen(open)
  }

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const id = setTimeout(() => setAnimating(false), 300)
    return () => clearTimeout(id)
  }, [menuOpen])

  const isActive = (path) => location.pathname === path
  const closeMenu = () => setMenu(false)

  // Close the sidebar on Escape and stop the page behind it from scrolling
  useEffect(() => {
    if (!menuOpen) return
    function handleKey(e) {
      if (e.key === 'Escape') setMenu(false)
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <nav className={styles.navigation}>
      <div className={styles.navContainer}>
        <div className={styles.navLogo}>Abby &amp; Jordan</div>

        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setMenu(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
        >
          <Menu size={26} />
        </button>

        <div
          className={`${styles.backdrop} ${menuOpen ? styles.visible : ''}`}
          onClick={closeMenu}
          aria-hidden="true"
        />

        <ul
          id="site-menu"
          className={`${styles.navMenu} ${menuOpen ? styles.open : ''} ${animating ? styles.animate : ''}`}
        >
          <li className={styles.closeItem}>
            <p className={styles.mobileDate}>A&amp;J 7/3/27</p>
            <button type="button" className={styles.closeButton} onClick={closeMenu} aria-label="Close menu">
              <X size={26} />
            </button>
          </li>
          {LINKS.map(({ label, path }) => (
            <li key={path}>
              <Link
                to={path}
                onClick={closeMenu}
                className={isActive(path) ? `${styles.navLink} ${styles.active}` : styles.navLink}
              >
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
