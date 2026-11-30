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
      },
      {
        id: 'cocktail-hour-fri-1',
        icon: 'cocktail',
        title: 'Cocktail Hour',
        day: '20270702',
        start: '1800',
        end: '1900',
        timeLabel: '6:00 pm - 7:00 pm',
        venue: VENUE,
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

function Icon({ type }) {
  const common = {
    width: 56,
    height: 56,
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    className: styles.icon,
  }

  if (type === 'dinner') {
    return (
      <svg {...common}>
        <circle cx="32" cy="34" r="16" />
        <circle cx="32" cy="34" r="11" />
        <path d="M8 16v12c0 3 2 5 4 5s4-2 4-5V16M12 16v34" />
        <path d="M56 16c-3 2-4 6-4 12 0 3 2 5 4 5v15M56 16v34" />
      </svg>
    )
  }

  if (type === 'ceremony') {
    return (
      <svg {...common}>
        <path d="M26 24c-2-4-8-4-10 0-2 4 0 8 10 16 10-8 12-12 10-16-2-4-8-4-10 0z" />
        <path d="M44 24c-2-4-8-4-10 0-2 4 0 8 10 16 10-8 12-12 10-16-2-4-8-4-10 0z" />
      </svg>
    )
  }

  // cocktail: calendar with heart
  return (
    <svg {...common}>
      <rect x="10" y="14" width="44" height="40" rx="4" />
      <path d="M10 24h44M22 9v8M42 9v8" />
      <path d="M32 46c-6-4-9-7-9-11 0-3 2-5 5-5 2 0 3 1 4 3 1-2 2-3 4-3 3 0 5 2 5 5 0 4-3 7-9 11z" />
    </svg>
  )
}

function googleCalendarUrl(event, title) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${event.day}T${event.start}00/${event.day}T${event.end}00`,
    ctz: 'America/New_York',
  })
  if (event.venue) params.set('location', `${event.venue.name}, ${event.venue.address}`)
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
              <Icon type={event.icon} />
              <h3 className={styles.title}>{event.title}</h3>
              <p className={styles.time}>{event.timeLabel}</p>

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
            </article>
          ))}
        </section>
      ))}
      </div>
    </div>
  )
}

export default EventDetails
