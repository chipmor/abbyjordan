import styles from './AboutUs.module.css'

function AboutUs() {
  return (
    <div className={styles.container}>
      <section className={styles.section}>
        <h2>Our Story</h2>
        <p>
          It all started when a certain ogre was minding his own business in his swamp, just trying to enjoy some peace and quiet.
          Then a feisty princess showed up—literally fleeing a dragon. What began as an unwanted adventure turned into true love,
          and despite all our denials along the way, we eventually realized we were destined for each other.
        </p>
        <p>
          After surviving encounters with a talking donkey, a talkative Puss in Boots, and several royal family dinners,
          we knew we had something special. Today, we're thrilled to celebrate our love and say "I do" in front of everyone
          who believes in happy endings.
        </p>
      </section>

      <section className={styles.section}>
        <h2>About Us</h2>
        <div className={styles.couple}>
          <div className={styles.personInfo}>
            <h3>Shrek</h3>
            <p>
              An ogre through and through, Shrek is known for his layers (literally), his gruff exterior,
              and his soft interior. He enjoys peaceful swamps, onions, and occasional adventures.
              Despite his initial protests about marriage, Shrek wouldn't trade Fiona for anything—not even a year's supply of eyeball soup.
            </p>
          </div>
          <div className={styles.personInfo}>
            <h3>Fiona</h3>
            <p>
              Once a princess waiting in a tower, Fiona is brave, witty, and far more than a damsel in distress.
              She can handle a sword, a crossbow, and a stubborn ogre with equal grace. Her adventurous spirit
              and warrior princess attitude are what truly captured Shrek's heart beneath that green exterior.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Our Journey</h2>
        <div className={styles.timeline}>
          <div className={styles.timelineItem}>
            <div className={styles.timelineYear}>Once Upon a Time</div>
            <div className={styles.timelineDescription}>Shrek meets Fiona in a tower. Shenanigans ensue.</div>
          </div>
          <div className={styles.timelineItem}>
            <div className={styles.timelineYear}>The Adventure</div>
            <div className={styles.timelineDescription}>We discovered that ogres are like onions—they have layers. So do relationships.</div>
          </div>
          <div className={styles.timelineItem}>
            <div className={styles.timelineYear}>Through Thick and Green</div>
            <div className={styles.timelineDescription}>Fiona went full ogre mode and we realized we were perfect together, warts and all.</div>
          </div>
          <div className={styles.timelineItem}>
            <div className={styles.timelineYear}>Happily Ever After</div>
            <div className={styles.timelineDescription}>We're finally saying "I do!" Donkey will likely cry. We're okay with that.</div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutUs
