import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react'
import { galleryItems, galleryFilters } from '../data/galleryData.js'

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeImage, setActiveImage] = useState(null)
  const visibleItems = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.filter === activeFilter)

  useEffect(() => {
    if (!activeImage) return undefined

    function onKeyDown(event) {
      if (event.key === 'Escape') setActiveImage(null)
      if (event.key === 'ArrowRight') moveImage(1)
      if (event.key === 'ArrowLeft') moveImage(-1)
    }

    function moveImage(direction) {
      const currentIndex = visibleItems.findIndex((item) => item.id === activeImage.id)
      const nextIndex = (currentIndex + direction + visibleItems.length) % visibleItems.length
      setActiveImage(visibleItems[nextIndex])
    }

    document.body.classList.add('lightbox-open')
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('lightbox-open')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeImage, visibleItems])

  function changeImage(direction) {
    const currentIndex = visibleItems.findIndex((item) => item.id === activeImage.id)
    const nextIndex = (currentIndex + direction + visibleItems.length) % visibleItems.length
    setActiveImage(visibleItems[nextIndex])
  }

  return (
    <section className="gallery-section section-pad" id="gallery">
      <div className="section-shell">
        <div className="gallery-heading">
          <div>
            <span className="eyebrow">A little inspiration</span>
            <h2>Gathered moments,<br /><em>beautifully</em> remembered.</h2>
          </div>
          <p>Real celebrations, carefully imagined.<br />A glimpse of what we can create together.</p>
        </div>
        <div className="gallery-toolbar">
          <div className="gallery-filters" role="group" aria-label="Filter gallery by event type">
            {galleryFilters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={activeFilter === filter ? 'filter-button is-active' : 'filter-button'}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
          <span className="gallery-count">{String(visibleItems.length).padStart(2, '0')} moments</span>
        </div>
        <motion.div layout className="gallery-grid">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, index) => (
              <motion.button
                className={`gallery-card gallery-card-${item.shape}`}
                key={item.id}
                type="button"
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: index * 0.025 }}
                onClick={() => setActiveImage(item)}
                aria-label={`Open photo: ${item.title}, ${item.category}`}
              >
                <img src={item.image} alt={item.alt} loading="lazy" />
                <span className="gallery-overlay">
                  <span><small>{item.category}</small><strong>{item.title}</strong></span>
                  <Maximize2 size={16} />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
        <div className="gallery-footnote"><span>01 — 08</span><span>Every detail tells a story.</span><a href="#contact">Dreaming up your day? <ArrowRight size={15} /></a></div>
      </div>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery image: ${activeImage.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setActiveImage(null)
            }}
          >
            <button className="lightbox-close" type="button" onClick={() => setActiveImage(null)} aria-label="Close image"><X size={23} /></button>
            <button className="lightbox-arrow lightbox-prev" type="button" onClick={() => changeImage(-1)} aria-label="Previous image"><ArrowLeft size={20} /></button>
            <motion.div className="lightbox-content" key={activeImage.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
              <img src={activeImage.image} alt={activeImage.alt} />
              <div className="lightbox-caption"><span><small>{activeImage.category}</small><strong>{activeImage.title}</strong></span><span>{String(visibleItems.findIndex((item) => item.id === activeImage.id) + 1).padStart(2, '0')} / {String(visibleItems.length).padStart(2, '0')}</span></div>
            </motion.div>
            <button className="lightbox-arrow lightbox-next" type="button" onClick={() => changeImage(1)} aria-label="Next image"><ArrowRight size={20} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
