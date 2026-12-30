import { useState } from 'react'
import styles from './Admin.module.css'

function Admin() {
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState('locked') // locked | loading | ready | error
  const [rsvps, setRsvps] = useState([])
  const [message, setMessage] = useState('')

  async function handleLogin(e) {
    e.preventDefault()
    setStatus('loading')
    setMessage('')

    try {
      const res = await fetch('/.netlify/functions/admin-rsvps', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const result = await res.json().catch(() => ({}))

      if (res.ok && result.ok) {
        setRsvps(result.rsvps)
        setStatus('ready')
      } else {
        setStatus('error')
        setMessage(result.error || 'Something went wrong.')
      }
    } catch {
      setStatus('error')
      setMessage('Could not reach the server. Please try again.')
    }
  }

  function handleLock() {
    setPassword('')
    setRsvps([])
    setStatus('locked')
    setMessage('')
  }

  if (status !== 'ready') {
    return (
      <div className={styles.page}>
        <div className={styles.loginBox}>
          <h2 className={styles.heading}>Admin</h2>
          <form onSubmit={handleLogin}>
            <label htmlFor="admin-password" className={styles.label}>Password</label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className={styles.input}
            />
            <button type="submit" className={styles.button} disabled={status === 'loading'}>
              {status === 'loading' ? 'Checking...' : 'Sign in'}
            </button>
          </form>
          {message && <p className={styles.error}>{message}</p>}
        </div>
      </div>
    )
  }

  const attending = rsvps.filter((r) => r.attending?.startsWith('Yes')).length
  const declined = rsvps.filter((r) => r.attending?.startsWith('No')).length
  const totalGuests = rsvps
    .filter((r) => r.attending?.startsWith('Yes'))
    .reduce((sum, r) => sum + (parseInt(r.guestCount, 10) || 5), 0)

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <div className={styles.topBar}>
          <h2 className={styles.heading}>RSVPs</h2>
          <button type="button" className={styles.button} onClick={handleLock}>
            Sign out
          </button>
        </div>

        <p className={styles.summary}>
          {rsvps.length} responses · {attending} attending · {declined} declined · about {totalGuests} guests
        </p>

        {rsvps.length === 0 ? (
          <p className={styles.empty}>No RSVPs yet.</p>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Guests</th>
                  <th>Attending</th>
                  <th>Dietary</th>
                  <th>Special requests</th>
                  <th>Received</th>
                </tr>
              </thead>
              <tbody>
                {rsvps.map((r) => (
                  <tr key={`${r.receivedAt}-${r.email}`}>
                    <td>{r.name}</td>
                    <td>{r.email}</td>
                    <td>{r.guestCount}</td>
                    <td>{r.attending}</td>
                    <td>{r.dietaryRestrictions}</td>
                    <td>{r.specialRequests}</td>
                    <td>{new Date(r.receivedAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Admin
