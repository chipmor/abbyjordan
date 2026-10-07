import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import RSVP from './pages/RSVP'
import EventDetails from './pages/EventDetails'
import Registry from './pages/Registry'
import styles from './Layout.module.css'

function App() {
  return (
    <Router>
      <div className={styles.appWrapper}>
        <Navigation />

        <header className={styles.header}>
          <h1>Abby and Jordan</h1>
          <p className={styles.subtitle}>Welcome to our wedding website</p>
        </header>

        <main className={styles.mainContent}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rsvp" element={<RSVP />} />
            <Route path="/details" element={<EventDetails />} />
            <Route path="/registry" element={<Registry />} />
          </Routes>
        </main>

        <footer className={styles.footer}>
          <p>&copy; 2026 Abby & Jordan. Some rights reserved.</p>
        </footer>
      </div>
    </Router>
  )
}

export default App
