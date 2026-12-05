import { ExternalLink } from 'lucide-react'
import styles from './Travel.module.css'

const HOTELS = [
  {
    name: 'Hampton Inn & Suites Leesburg',
    address: '117 Fort Evans Rd, Leesburg, VA 20176',
    phone: '(703) 669-8640',
    bookingUrl:
      'https://www.hilton.com/en/attend-my-event/waslbhx-94p-8d8f0517-f0ac-4f42-b9cc-580894c12256/',
    discountCode: '94P',
  },
  {
    name: 'Homewood Suites by Hilton Leesburg',
    address: '115 Fort Evans Rd NE, Leesburg, VA 20176',
    phone: '(571) 258-1068',
    bookingUrl:
      'https://www.hilton.com/en/attend-my-event/waslghw-93u-079504cd-3999-4aa1-907b-9d51d440de27/',
    discountCode: '93U',
  },
  {
    name: 'Home2 Suites by Hilton Leesburg',
    address: '420 Fort Evans Rd NE, Leesburg, VA',
    phone: '(571) 209-1010',
    websiteUrl: 'https://www.hilton.com/en/hotels/iadleht-home2-suites-leesburg/',
  },
  {
    name: 'Best Western Leesburg Hotel & Conference Center',
    address: '726 East Market St, Leesburg, VA',
    phone: '(703) 777-9400',
    websiteUrl:
      'https://bestwestern.com/en_US/book/hotels-in-leesburg/best-western-leesburg-hotel-conference-center/propertyCode.47076.html',
  },
]

const BOOK_BY = 'June 3, 2027'

function mapUrl(address) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
}

function Travel() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>Looking for a place to stay?</h2>

        <div className={styles.list}>
          {HOTELS.map((hotel) => (
            <article
              key={hotel.name}
              className={`${styles.hotel} ${hotel.bookingUrl ? '' : styles.linkOnly}`}
            >
              <div className={styles.main}>
                <h3 className={styles.name}>{hotel.name}</h3>

              <a
                href={mapUrl(hotel.address)}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.address}
              >
                {hotel.address}
              </a>
                <p className={styles.phone}>{hotel.phone}</p>
              </div>

              <div className={styles.details}>
              {hotel.bookingUrl && (
                <>
                  <a
                    href={hotel.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.button}
                  >
                    Book your stay
                  </a>
                  <p className={styles.note}>
                    Discount code: <strong>{hotel.discountCode}</strong>
                  </p>
                  <p className={styles.note}>Must book by {BOOK_BY} to guarantee a room.</p>
                </>
              )}

              {hotel.websiteUrl && (
                <a
                  href={hotel.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.plainLink}
                >
                  Visit hotel website
                  <ExternalLink size={14} strokeWidth={1.8} className={styles.linkIcon} aria-hidden="true" />
                </a>
              )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Travel
