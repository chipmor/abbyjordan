import Navigation from '../components/Navigation'

function LandingPage() {
  return (
    <div className="landing-page">
      <Navigation />
      <header className="header">
        <h1>Abby Jordan</h1>
        <p className="subtitle">Welcome to my website</p>
      </header>

      <main className="main-content">
        <section className="hero">
          <h2>Hello! 👋</h2>
          <p>This is your landing page. You can customize this content to match your vision.</p>
        </section>

        <section className="features">
          <h2>Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>⚡ Fast</h3>
              <p>Built with React and Vite for optimal performance</p>
            </div>
            <div className="feature-card">
              <h3>🎨 Customizable</h3>
              <p>Easy to style and modify to your liking</p>
            </div>
            <div className="feature-card">
              <h3>📱 Responsive</h3>
              <p>Works great on all devices and screen sizes</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; 2027 Abby Jordan. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default LandingPage
