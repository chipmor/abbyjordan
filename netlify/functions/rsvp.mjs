import { getStore } from '@netlify/blobs'

// Two copies of every RSVP: one saved in Netlify Blobs (read by the admin
// page) and one forwarded to Formspree (the existing copy in its dashboard).
const FORMSPREE_URL = 'https://formspree.io/f/meaeezwk'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function clean(value, max = 500) {
  return String(value ?? '').trim().slice(0, max)
}

export default async (req) => {
  if (req.method !== 'POST') {
    return json({ ok: false, error: 'Method not allowed' }, 405)
  }

  let body
  try {
    body = await req.json()
  } catch {
    return json({ ok: false, error: 'Invalid request' }, 400)
  }

  const record = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    guestCount: clean(body.guestCount, 10),
    attending: clean(body.attending, 60),
    dietaryRestrictions: clean(body.dietaryRestrictions, 1000),
    specialRequests: clean(body.specialRequests, 1000),
    receivedAt: new Date().toISOString(),
  }

  if (!record.name || !EMAIL_PATTERN.test(record.email) || !record.attending) {
    return json({ ok: false, error: 'Please fill in name, email, and attendance.' }, 400)
  }

  // Copy 1: Netlify Blobs
  try {
    const key = `${record.receivedAt}-${crypto.randomUUID()}`
    await getStore('rsvps').setJSON(key, record)
  } catch (err) {
    console.error('Blobs save failed', err)
    return json({ ok: false, error: 'Could not save your RSVP. Please try again.' }, 500)
  }

  // Copy 2: Formspree. A failure here doesn't block the RSVP, since copy 1 is saved.
  try {
    await fetch(FORMSPREE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(record),
    })
  } catch (err) {
    console.error('Formspree forward failed', err)
  }

  return json({ ok: true })
}
