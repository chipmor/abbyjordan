import Gallery from '../components/Gallery'
import Countdown from '../components/Countdown'
import introStyles from '../components/Intro.module.css'
import styles from './Home.module.css'

function Home() {
  return (
    <div className={styles.page}>
      <Gallery />

      <section className={introStyles.intro}>
        <h1 className={introStyles.names}>
          Abby Morrow
          <span className={introStyles.and}>and</span>
          Jordan Aley
        </h1>
        <p className={introStyles.details}>
          July 3, 2027
          <br />
          Leesburg, VA
        </p>
        <img
          src="/images/details-photo.jpg"
          alt="Abby and Jordan"
          className={introStyles.photo}
        />
      </section>

      <div className={introStyles.countdownWrap}>
        <Countdown />
      </div>
    </div>
  )
}

export default Home
