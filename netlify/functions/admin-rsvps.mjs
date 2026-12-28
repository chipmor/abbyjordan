import { getStore } from '@netlify/blobs'
import { timingSafeEqual } from 'node:crypto'

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

// Compare in constant time so the password can't be guessed by timing
function passwordMatches(given, expected) {
  const a = Buffer.from(String(given ?? ''))
  const b = Buffer.from(String(expected))
  if (a.length !== b.length) return false
  return timingSafeEqual(a, b)
}

export default async (req) => {
  if (req.method !== 'POST') {
    return json({ ok: false, error: 'Method not allowed' }, 405)
  }

  const expected = process.env.ADMIN_PASSWORD
  if (!expected) {
    return json({ ok: false, error: 'Admin password is not configured.' }, 500)
  }

  let body
  try {
    body = await req.json()
  } catch {
    return json({ ok: false, error: 'Invalid request' }, 400)
  }

  if (!passwordMatches(body.password, expected)) {
    return json({ ok: false, error: 'Incorrect password' }, 401)
  }

  try {
    const store = getStore('rsvps')
    const { blobs } = await store.list()
    const records = await Promise.all(
      blobs.map((entry) => store.get(entry.key, { type: 'json' }))
    )
    const rsvps = records
      .filter(Boolean)
      .sort((a, b) => (a.receivedAt < b.receivedAt ? 1 : -1))

    return json({ ok: true, rsvps })
  } catch (err) {
    console.error('Could not load RSVPs', err)
    return json({ ok: false, error: 'Could not load RSVPs.' }, 500)
  }
}
