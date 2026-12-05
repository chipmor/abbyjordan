import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import styles from './GalleryPage.module.css'

// Photos go in public/images/gallery-page/ with these filenames.
// "hero" is the large 3x3 photo, "tall" is the large 2x2 photo at the bottom.
const TOP_SECTION = [
  { src: '/images/gallery-page/photo-1.jpg', alt: 'Abby and Jordan', size: 'hero' },
  { src: '/images/gallery-page/photo-2.jpg', alt: 'Abby and Jordan', size: 'small' },
  { src: '/images/gallery-page/photo-3.jpg', alt: 'Abby and Jordan', size: 'small' },
  { src: '/images/gallery-page/photo-4.jpg', alt: 'Abby and Jordan', size: 'small' },
]

const BOTTOM_SECTION = [
  { src: '/images/gallery-page/photo-5.jpg', alt: 'Abby and Jordan', size: 'small' },
  { src: '/images/gallery-page/photo-6.jpg', alt: 'Abby and Jordan', size: 'small' },
  { src: '/images/gallery-page/photo-7.jpg', alt: 'Abby and Jordan', size: 'small' },
  { src: '/images/gallery-page/photo-8.jpg', alt: 'Abby and Jordan', size: 'small' },
  { src: '/images/gallery-page/photo-9.jpg', alt: 'Abby and Jordan', size: 'tall' },
]

// Every photo in on-page order, used by the viewer for navigation.
const ALL_PHOTOS = [...TOP_SECTION, ...BOTTOM_SECTION]

function Photo({ photo, onOpen }) {
  return (
    <button type="button" className={`${styles.tile} ${styles[photo.size]}`} onClick={onOpen}>
      <img src={photo.src} alt={photo.alt} loading="lazy" />
    </button>
  )
}

function Viewer({ index, onClose, onPrev, onNext }) {
  const photo = ALL_PHOTOS[index]

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'ArrowLeft') onPrev()
      else if (e.key === 'ArrowRight') onNext()
      else if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onPrev, onNext, onClose])

  // Rendered through a portal so the fixed overlay covers the whole window.
  // The page itself uses a transform, which would otherwise trap it.
  return createPortal(
    <div className={styles.viewer} role="dialog" aria-modal="true" onClick={onClose}>
      <button
        type="button"
        className={styles.close}
        onClick={onClose}
        aria-label="Close photo"
      >
        <X size={22} />
      </button>

      <button
        type="button"
        className={`${styles.arrow} ${styles.prev}`}
        onClick={(e) => {
          e.stopPropagation()
          onPrev()
        }}
        aria-label="Previous photo"
      >
        <ChevronLeft size={26} />
      </button>

      <img
        src={photo.src}
        alt={photo.alt}
        className={styles.viewerImage}
        onClick={(e) => e.stopPropagation()}
      />

      <button
        type="button"
        className={`${styles.arrow} ${styles.next}`}
        onClick={(e) => {
          e.stopPropagation()
          onNext()
        }}
        aria-label="Next photo"
      >
        <ChevronRight size={26} />
      </button>
    </div>,
    document.body
  )
}

function GalleryPage() {
  const [openIndex, setOpenIndex] = useState(null)

  const close = useCallback(() => setOpenIndex(null), [])
  const prev = useCallback(
    () => setOpenIndex((i) => (i + ALL_PHOTOS.length - 1) % ALL_PHOTOS.length),
    []
  )
  const next = useCallback(() => setOpenIndex((i) => (i + 1) % ALL_PHOTOS.length), [])

  const bottomStart = TOP_SECTION.length

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          {TOP_SECTION.map((photo, i) => (
            <Photo key={photo.src} photo={photo} onOpen={() => setOpenIndex(i)} />
          ))}
        </div>

        <div className={styles.grid}>
          {BOTTOM_SECTION.map((photo, i) => (
            <Photo
              key={photo.src}
              photo={photo}
              onOpen={() => setOpenIndex(bottomStart + i)}
            />
          ))}
        </div>
      </div>

      {openIndex !== null && (
        <Viewer index={openIndex} onClose={close} onPrev={prev} onNext={next} />
      )}
    </div>
  )
}

export default GalleryPage
