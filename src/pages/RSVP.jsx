import { useState } from 'react'
import styles from './RSVP.module.css'

function RSVP() {
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))

    setStatus('submitting')
    setErrorMessage('')

    try {
      const res = await fetch('/.netlify/functions/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await res.json().catch(() => ({}))

      if (res.ok && result.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
        setErrorMessage(result.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setErrorMessage('Something went wrong. Please check your connection and try again.')
    }
  }

  return (
    <>
      <section className={styles.hero}>
        <h2>We'd love to see you!</h2>
        <p>Please fill out the form below to RSVP for the event.</p>
      </section>

      <div className={styles.formContainer}>
        {status === 'success' && (
          <div className={styles.successMessage}>
            ✓ Thank you for your RSVP! We'll see you there!
          </div>
        )}

        {status === 'error' && (
          <div className={styles.errorMessage}>{errorMessage}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="name">
              Name <span className={styles.requiredField}>*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              placeholder="Your full name"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="email">
              Email <span className={styles.requiredField}>*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder="your@email.com"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="guestCount">
              Number of Guests
            </label>
            <select
              id="guestCount"
              name="guestCount"
              defaultValue="1"
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5+">5+ Guests</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label>
              Can you attend? <span className={styles.requiredField}>*</span>
            </label>
            <div className={styles.radioGroup}>
              <div className={styles.radioOption}>
                <input
                  type="radio"
                  id="attending-yes"
                  name="attending"
                  value="Yes, I'll be there!"
                  required
                />
                <label htmlFor="attending-yes">Yes, I'll be there!</label>
              </div>
              <div className={styles.radioOption}>
                <input
                  type="radio"
                  id="attending-no"
                  name="attending"
                  value="No, I can't make it"
                  required
                />
                <label htmlFor="attending-no">No, I can't make it</label>
              </div>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="dietaryRestrictions">
              Dietary Restrictions (Optional)
            </label>
            <textarea
              id="dietaryRestrictions"
              name="dietaryRestrictions"
              placeholder="Any allergies or dietary preferences..."
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="specialRequests">
              Special Requests (Optional)
            </label>
            <textarea
              id="specialRequests"
              name="specialRequests"
              placeholder="Let us know if there's anything special..."
            />
          </div>

          <button
            type="submit"
            className={styles.submitButton}
            disabled={status === 'submitting'}
          >
            {status === 'submitting' ? 'Submitting...' : 'Submit RSVP'}
          </button>
        </form>
      </div>
    </>
  )
}

export default RSVP
