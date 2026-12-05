import { useEffect, useState } from 'react'
import styles from './Countdown.module.css'

// Wedding ceremony: Saturday, July 3, 2027, 5:00 pm Eastern
const TARGET = new Date('2027-07-03T17:00:00-04:00')

function getTimeLeft(now) {
  const total = Math.max(0, TARGET - now)
  return {
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / (1000 * 60)) % 60),
    seconds: Math.floor((total / 1000) % 60),
    done: total === 0,
  }
}

function Countdown() {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(new Date()))

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft(new Date())), 1000)
    return () => clearInterval(id)
  }, [])

  if (timeLeft.done) {
    return <p className={styles.done}>We did it!</p>
  }

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ]

  return (
    <div className={styles.countdown} aria-label="Time until the wedding">
      {units.map(({ label, value }) => (
        <div key={label} className={styles.unit}>
          <span className={styles.value}>{String(value).padStart(2, '0')}</span>
          <span className={styles.label}>{label}</span>
        </div>
      ))}
    </div>
  )
}

export default Countdown
