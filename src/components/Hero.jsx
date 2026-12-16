import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <img

        className="hero-photo"
        src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2400&q=90"
        alt="A candlelit wedding celebration beneath a canopy of flowers"
        fetchPriority="high"
      />i
      <div className="hero-shade" />
      <div className="hero-grain" />
      <div className="hero-content">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero-kicker"><span /> Celebrations, thoughtfully styled <Sparkles size={13} /></span>
          <h1>Every celebration<br />deserves to be<br /><em>extraordinary.</em></h1>
          <p>Creating beautiful spaces and unforgettable memories for your special moments.</p>
          <div className="hero-actions">
            <a className="button button-light" href="#gallery">Explore our work <ArrowRight size={16} /></a>
            <a className="hero-text-link" href="#contact">Book your event <span><ArrowRight size={15} /></span></a>
          </div>
        </motion.div>
        <motion.div className="hero-side-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
          <span className="hero-note-line" />
          <span>From the first detail<br />to the last dance</span>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#services" aria-label="Scroll to explore"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
      <span className="hero-index">01 <i /> 08</span>
    </section>
  )
}
