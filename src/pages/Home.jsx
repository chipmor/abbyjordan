import { Link } from 'react-router-dom'
import Gallery from '../components/Gallery'
import styles from './Home.module.css'

function Home() {
  return (
    <>
      <Gallery />

      <section className={styles.about}>
        <h2>About Us</h2>
        <p>
          We're thrilled to share this special day with you. Thank you for being an important part of our journey.
          Join us as we celebrate our love and commitment to a lifetime together.
        </p>
      </section>

      <section className={styles.ctaSection}>
        <Link to="/rsvp" className={styles.rsvpButton}>
          RSVP Now
        </Link>
        <p className={styles.rsvpDeadline}>Please respond by June 1st</p>
      </section>
    </>
  )
}

export default Home
