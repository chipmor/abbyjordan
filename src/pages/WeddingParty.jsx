import styles from './WeddingParty.module.css'

const HONOR = [
  { name: 'DD Soforo', role: 'Matron of Honor', photo: '/images/wedding-party/dd-thumb.jpeg' },
  { name: 'Adrian Aley', role: 'Best Man' },
]

const BRIDESMAIDS = [
  { name: 'Myca Mitchell', photo: '/images/wedding-party/myca-thumb.jpg' },
  { name: 'Lemore Fritz' },
  { name: 'Mia Watson' },
  { name: 'LaNiika Stewart' },
  { name: 'MacKenzie Galloway', photo: '/images/wedding-party/mackenzie-thumb.jpg' },
  { name: 'Kamila Bourdouane', photo: '/images/wedding-party/kamila-thumb.jpg' },
  { name: 'Brielle Aley' },
]

const GROOMSMEN = [
  { name: 'Chip Morrow', photo: '/images/wedding-party/chip-thumb.jpg' },
  { name: 'Jayson Robinson' },
  { name: 'Parker Holland' },
  { name: 'Michael Mann' },
  { name: 'Gabe Aley' },
  { name: 'Chase Camp' },
  { name: 'Bryan Cook' },
]

// Pair each bridesmaid with a groomsman, one per row across the aisle
const ROWS = BRIDESMAIDS.map((bridesmaid, i) => [bridesmaid, GROOMSMEN[i]])

function WeddingParty() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>Wedding Party</h2>

        <section className={styles.honor}>
          {HONOR.map((person) => (
            <div key={person.name} className={styles.honorMember}>
              <p className={styles.role}>{person.role}</p>
              <div className={styles.nameRow}>
                <p className={styles.name}>{person.name}</p>
                {person.photo && (
                  <img className={styles.thumb} src={person.photo} alt="" loading="lazy" />
                )}
              </div>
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
            <div key={bridesmaid.name} className={styles.row}>
              <div className={styles.bridesmaid}>
                <span>{bridesmaid.name}</span>
                {bridesmaid.photo && (
                  <img className={styles.thumb} src={bridesmaid.photo} alt="" loading="lazy" />
                )}
              </div>
              <span className={styles.line} aria-hidden="true" />
              <div className={styles.groomsman}>
                {groomsman.photo && (
                  <img className={styles.thumb} src={groomsman.photo} alt="" loading="lazy" />
                )}
                <span>{groomsman.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default WeddingParty
