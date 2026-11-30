import { useEffect, useState } from 'react'
import styles from './Gallery.module.css'

const IMAGES = [
  { src: '/images/gallery-1.jpg', alt: 'Abby and Jordan photo 1' },
  { src: '/images/gallery-2.jpg', alt: 'Abby and Jordan photo 2' },
  { src: '/images/gallery-3.jpg', alt: 'Abby and Jordan photo 3' },
  { src: '/images/gallery-4.jpg', alt: 'Abby and Jordan photo 4' },
]

const INTERVAL_MS = 5000

function Gallery() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % IMAGES.length)
    }, INTERVAL_MS)
    return () => clearInterval(id)
  }, [])

  return (
    <div className={styles.gallery}>
      {IMAGES.map((image, i) => (
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          className={`${styles.slide} ${i === current ? styles.visible : ''}`}
        />
      ))}

      <div className={styles.indicators}>
        {IMAGES.map((image, i) => (
          <button
            key={image.src}
            type="button"
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === current}
            onClick={() => setCurrent(i)}
            className={`${styles.indicator} ${i === current ? styles.active : ''}`}
          />
        ))}
      </div>
    </div>
  )
}

export default Gallery
