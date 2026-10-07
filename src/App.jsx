import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import RSVP from './pages/RSVP'
import EventDetails from './pages/EventDetails'
import Registry from './pages/Registry'

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <Navigation />

        <header className="header">
          <h1>Abby and Jordan</h1>
          <p className="subtitle">Welcome to our wedding website</p>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rsvp" element={<RSVP />} />
            <Route path="/details" element={<EventDetails />} />
            <Route path="/registry" element={<Registry />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>&copy; 2026 Abby & Jordan. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  )
}

export default App
