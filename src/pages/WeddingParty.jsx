import styles from './WeddingParty.module.css'

const HONOR = [
  { name: 'DD Soforo', role: 'Matron of Honor', photo: '/images/wedding-party/dd-thumb.jpeg' },
  { name: 'Adrian Aley', role: 'Best Man', photo: '/images/wedding-party/adrian-thumb.jpg' },
]

// The matron sits left of the middle, the best man right of it
const [matron, bestMan] = HONOR

const BRIDESMAIDS = [
  { name: 'Myca Mitchell', photo: '/images/wedding-party/myca-thumb.jpg' },
  { name: 'Lemore Fritz', photo: '/images/wedding-party/lemore-thumb.jpg' },
  { name: 'Mia Watson' },
  { name: 'LaNiika Stewart' },
  { name: 'MacKenzie Galloway', photo: '/images/wedding-party/mackenzie-thumb.jpg' },
  { name: 'Kamila Bourdouane', photo: '/images/wedding-party/kamila-thumb.jpg' },
  { name: 'Brielle Aley', photo: '/images/wedding-party/brielle-thumb.jpg' },
]

const GROOMSMEN = [
  { name: 'Chip Morrow', photo: '/images/wedding-party/chip-thumb.jpg' },
  { name: 'Jayson Robinson', photo: '/images/wedding-party/jayson-thumb.jpg' },
  { name: 'Parker Holland', photo: '/images/wedding-party/parker-thumb.jpg' },
  { name: 'Michael Mann', photo: '/images/wedding-party/michael-thumb.jpg' },
  { name: 'Gabe Aley' },
  { name: 'Chase Camp', photo: '/images/wedding-party/chase-thumb.jpg' },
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
          <div className={styles.honorLeft}>
            <p className={styles.role}>{matron.role}</p>
            <div className={styles.nameRow}>
              <p className={styles.name}>{matron.name}</p>
              {matron.photo && (
                <img className={styles.thumb} src={matron.photo} alt="" loading="lazy" />
              )}
            </div>
          </div>
          <div className={styles.honorRight}>
            <p className={styles.role}>{bestMan.role}</p>
            <div className={styles.nameRow}>
              {bestMan.photo && (
                <img className={styles.thumb} src={bestMan.photo} alt="" loading="lazy" />
              )}
              <p className={styles.name}>{bestMan.name}</p>
            </div>
          </div>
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
