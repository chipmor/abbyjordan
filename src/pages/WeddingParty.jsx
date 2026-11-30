import styles from './WeddingParty.module.css'

const HONOR = [
  { name: 'DD Soforo', role: 'Matron of Honor' },
  { name: 'Adrian Aley', role: 'Best Man' },
]

const BRIDESMAIDS = [
  'Myca Mitchell',
  'Lemore Fritz',
  'Mia Watson',
  'LaNiika Stewart',
  'MacKenzie Galloway',
  'Kamila Bourdouane',
  'Brielle Aley',
]

const GROOMSMEN = [
  'Chip Morrow',
  'Jayson Robinson',
  'Parker Holland',
  'Michael Mann',
  'Gabe Aley',
  'Chase Camp',
  'Bryan Cook',
]

function WeddingParty() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>Wedding Party</h2>

        <section className={styles.honor}>
          {HONOR.map((person) => (
            <div key={person.name} className={styles.honorMember}>
              <p className={styles.role}>{person.role}</p>
              <p className={styles.name}>{person.name}</p>
            </div>
          ))}
        </section>

        <div className={styles.columns}>
          <section>
            <h3 className={styles.groupHeading}>Bridesmaids</h3>
            <ul className={styles.list}>
              {BRIDESMAIDS.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className={styles.groupHeading}>Groomsmen</h3>
            <ul className={styles.list}>
              {GROOMSMEN.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}

export default WeddingParty
