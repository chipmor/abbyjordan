import { UtensilsCrossed, CalendarHeart, HeartHandshake } from 'lucide-react'
import styles from './EventDetails.module.css'

const VENUE = {
  name: 'Raspberry Plain Manor',
  address: '16500 Agape Ln, Leesburg, VA 20176',
}

// Times are Eastern (Leesburg, VA). Dates are YYYYMMDD, times are 24h HHMM.
const SCHEDULE = [
  {
    date: 'Friday, July 2, 2027',
    events: [
      {
        id: 'rehearsal-dinner',
        icon: 'dinner',
        title: 'Rehearsal Dinner',
        day: '20270702',
        start: '1700',
        end: '2000',
        timeLabel: '5:00 pm - 8:00 pm',
        locationTbd: true,
      },
      {
        id: 'cocktail-hour-fri-1',
        icon: 'cocktail',
        title: 'Cocktail Hour',
        day: '20270702',
        start: '1800',
        end: '1900',
        timeLabel: '6:00 pm - 7:00 pm',
        locationTbd: true,
      },
    ],
  },
  {
    date: 'Saturday, July 3, 2027',
    events: [
      {
        id: 'wedding-ceremony',
        icon: 'ceremony',
        title: 'Wedding Ceremony',
        day: '20270703',
        start: '1700',
        end: '1800',
        timeLabel: '5:00 pm - 6:00 pm',
        venue: VENUE,
      },
    ],
  },
]

const ICONS = {
  dinner: UtensilsCrossed,
  cocktail: CalendarHeart,
  ceremony: HeartHandshake,
}

function Icon({ type }) {
  const LucideIcon = ICONS[type]
  return <LucideIcon size={56} strokeWidth={1.4} className={styles.icon} aria-hidden="true" />
}

function googleCalendarUrl(event, title) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${event.day}T${event.start}00/${event.day}T${event.end}00`,
    ctz: 'America/New_York',
  })
  if (event.venue) params.set('location', `${event.venue.name}, ${event.venue.address}`)
  else if (event.locationTbd) params.set('location', 'Leesburg, VA')
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

function mapUrl(venue) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${venue.name}, ${venue.address}`
  )}`
}

function EventDetails() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
      {SCHEDULE.map((day) => (
        <section key={day.date} className={styles.day}>
          <h2 className={styles.dateHeading}>{day.date}</h2>

          {day.events.map((event) => (
            <article key={event.id} className={styles.event}>
              <div className={styles.main}>
                <Icon type={event.icon} />
                <h3 className={styles.title}>{event.title}</h3>
                <p className={styles.time}>{event.timeLabel}</p>
              </div>

              <div className={styles.details}>
              {event.locationTbd && (
                <div className={styles.venue}>
                  <p className={styles.venueName}>Leesburg, Virginia</p>
                  <p className={styles.venueName}>Location to be determined</p>
                </div>
              )}

              {event.venue && (
                <div className={styles.venue}>
                  <p className={styles.venueName}>{event.venue.name}</p>
                  <a
                    href={mapUrl(event.venue)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.address}
                  >
                    {event.venue.address}
                  </a>
                </div>
              )}

              <div className={styles.buttons}>
                {event.venue && (
                  <a
                    href={mapUrl(event.venue)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.button}
                  >
                    Map
                  </a>
                )}
                <a
                  href={googleCalendarUrl(event, event.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.button}
                >
                  Add to calendar
                </a>
              </div>
              </div>
            </article>
          ))}
        </section>
      ))}
      </div>
    </div>
  )
}

export default EventDetails
