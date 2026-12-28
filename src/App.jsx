import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import EventDetails from './pages/EventDetails'
import Registry from './pages/Registry'
import WeddingParty from './pages/WeddingParty'
import Travel from './pages/Travel'
import GalleryPage from './pages/GalleryPage'
import Admin from './pages/Admin'
import styles from './Layout.module.css'

function App() {
  return (
    <Router>
      <div className={styles.appWrapper}>
        <Navigation />

        <main className={styles.mainContent}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/details" element={<EventDetails />} />
            <Route path="/registry" element={<Registry />} />
            <Route path="/wedding-party" element={<WeddingParty />} />
            <Route path="/travel" element={<Travel />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>

        <footer className={styles.footer}>
          <p>&copy; 2027 Abby & Jordan</p>
        </footer>
      </div>
    </Router>
  )
}

export default App