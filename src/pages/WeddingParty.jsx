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

// Pair each bridesmaid with a groomsman, one per row across the aisle
const ROWS = BRIDESMAIDS.map((name, i) => [name, GROOMSMEN[i]])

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

        <div className={styles.aisle}>
          <div className={`${styles.row} ${styles.labels}`}>
            <h3 className={styles.sideLabel}>Bridesmaids</h3>
            <span className={styles.line} aria-hidden="true" />
            <h3 className={`${styles.sideLabel} ${styles.sideLabelRight}`}>Groomsmen</h3>
          </div>

          {ROWS.map(([bridesmaid, groomsman]) => (
            <div key={bridesmaid} className={styles.row}>
              <p className={styles.bridesmaid}>{bridesmaid}</p>
              <span className={styles.line} aria-hidden="true" />
              <p className={styles.groomsman}>{groomsman}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default WeddingParty
