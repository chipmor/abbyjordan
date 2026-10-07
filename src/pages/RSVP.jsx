import { useState } from 'react'
import styles from './RSVP.module.css'

function RSVP() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    guestCount: '1',
    attending: '',
    dietaryRestrictions: '',
    specialRequests: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!formData.attending) {
      newErrors.attending = 'Please indicate if you can attend'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    console.log('RSVP Submitted:', formData)
    setSubmitted(true)

    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        guestCount: '1',
        attending: '',
        dietaryRestrictions: '',
        specialRequests: '',
      })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <>
      <section className={styles.hero}>
        <h2>We'd love to see you!</h2>
        <p>Please fill out the form below to RSVP for the event.</p>
      </section>

      <div className={styles.formContainer}>
        {submitted && (
          <div className={styles.successMessage}>
            ✓ Thank you for your RSVP! We'll see you there!
          </div>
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
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
            />
            {errors.name && <div className={styles.errorMessage}>{errors.name}</div>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="email">
              Email <span className={styles.requiredField}>*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
            />
            {errors.email && <div className={styles.errorMessage}>{errors.email}</div>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="guestCount">
              Number of Guests
            </label>
            <select
              id="guestCount"
              name="guestCount"
              value={formData.guestCount}
              onChange={handleChange}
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
                  value="yes"
                  checked={formData.attending === 'yes'}
                  onChange={handleChange}
                />
                <label htmlFor="attending-yes">Yes, I'll be there!</label>
              </div>
              <div className={styles.radioOption}>
                <input
                  type="radio"
                  id="attending-no"
                  name="attending"
                  value="no"
                  checked={formData.attending === 'no'}
                  onChange={handleChange}
                />
                <label htmlFor="attending-no">No, I can't make it</label>
              </div>
            </div>
            {errors.attending && <div className={styles.errorMessage}>{errors.attending}</div>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="dietaryRestrictions">
              Dietary Restrictions (Optional)
            </label>
            <textarea
              id="dietaryRestrictions"
              name="dietaryRestrictions"
              value={formData.dietaryRestrictions}
              onChange={handleChange}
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
              value={formData.specialRequests}
              onChange={handleChange}
              placeholder="Let us know if there's anything special..."
            />
          </div>

          <button type="submit" className={styles.submitButton}>
            Submit RSVP
          </button>
        </form>
      </div>
    </>
  )
}

export default RSVP
