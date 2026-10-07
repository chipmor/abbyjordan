function Home() {
  return (
    <>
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
    </>
  )
}

export default Home
