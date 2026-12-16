import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  Camera,
  Check,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
} from 'lucide-react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Gallery from './components/Gallery.jsx'
import { services } from './data/servicesData.js'
import { featuredEvents } from './data/featuredEvents.js'
import { CONTACT_DETAILS } from './data/siteConfig.js'

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}
const currentYear = new Date().getFullYear()

const whyUs = [
  { icon: Sparkles, title: 'Creative by nature', text: 'Thoughtful concepts that feel personal, never pulled from a template.' },
  { icon: Heart, title: 'Made with feeling', text: 'We listen closely, then bring all the little details together with care.' },
  { icon: Check, title: 'Your day, your way', text: 'Every palette, flower and finishing touch is tailored to your celebration.' },
  { icon: Star, title: 'Memories that stay', text: 'Beautifully considered spaces made for the moments you will remember.' },
]

const testimonials = [
  {
    quote: '“The whole setup felt so thoughtful and beautiful. Our family could not stop taking pictures.”',
    name: 'A happy client',
    event: 'Celebration review · Replace with real feedback',
  },
  {
    quote: '“They understood the mood we wanted right away and made the day feel truly special.”',
    name: 'A happy client',
    event: 'Celebration review · Replace with real feedback',
  },
  {
    quote: '“From the first idea to the final details, everything came together with so much care.”',
    name: 'A happy client',
    event: 'Celebration review · Replace with real feedback',
  },
]

function SectionHeading({ eyebrow, title, copy, light = false }) {
  return (
    <motion.div
      className={`section-heading${light ? ' section-heading-light' : ''}`}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </motion.div>
  )
}

function Services() {
  return (
    <section className="services section-pad" id="services">
      <div className="section-shell">
        <SectionHeading
          eyebrow="A little something for every occasion"
          title={<>Beautifully dressed<br />for your big moments.</>}
          copy="From the first welcome to the last photograph, we create celebrations that feel like you."
        />
        <div className="service-grid">
          {services.map((service, index) => (
            <motion.a
              className="service-card"
              href="#gallery"
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: (index % 4) * 0.08 }}
            >
              <div className="service-image-wrap">
                <img src={service.image} alt={service.alt} loading="lazy" />
                <span className="service-number">0{index + 1}</span>
                <span className="service-arrow" aria-hidden="true"><ArrowDownRight size={20} /></span>
              </div>
              <div className="service-copy">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </motion.a>
          ))}
        </div>
        <a className="text-link services-link" href="#contact">Tell us what you’re celebrating <ArrowRight size={16} /></a>
      </div>
    </section>
  )
}

function FeaturedEvents() {
  return (
    <section className="featured section-pad" id="stories">
      <div className="section-shell">
        <SectionHeading
          eyebrow="A few stories we love"
          title={<>Made for the moment.<br />Remembered for years.</>}
          copy="Every event begins with a feeling. Here are a few celebrations shaped around one."
        />
        
        <div className="featured-list">
          {featuredEvents.map((event, index) => (
            <motion.article
              className={`featured-project${index % 2 ? ' featured-project-reverse' : ''}`}
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
            >
              <a className="featured-image" href="#gallery" aria-label={`Explore ${event.title} in the gallery`}>
                <img src={event.image} alt={event.alt} loading="lazy" />
                <span className="image-index">0{index + 1} / 03</span>
              </a>
              <div className="featured-copy">
                <span className="eyebrow">{event.category}</span>
                <h3>{event.title}</h3>
                <p>{event.description}</p>
                <a className="text-link" href="#gallery">Explore the gallery <ArrowRight size={16} /></a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about section-pad" id="about">
      <div className="section-shell about-layout">
        <motion.div className="about-image" initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85"
            alt="Romantic floral event table styling in warm evening light"
            loading="lazy"
          />
          <div className="about-image-note"><span>Thoughtfully made</span><span>with love, always</span></div>
        </motion.div>
        <motion.div className="about-copy" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="eyebrow">A little about us</span>
          <h2>We believe the<br />details make the day.</h2>
          <p className="about-lead">Swarali Events began with a simple love for bringing people together in beautiful spaces.</p>
          <p>We’re a passionate team of decorators who believe your celebration should feel every bit as special as the people gathered around you. From the first conversation to the final flower, we bring creativity, care and a thoughtful eye to every detail.</p>
          <p>Big, small, traditional or entirely your own — we’re here to make it feel like yours.</p>
          <a className="text-link" href="#contact">Let’s make something beautiful <ArrowRight size={16} /></a>
        </motion.div>
      </div>
    </section>
  )
}

function WhyChooseUs() {
  return (
    <section className="why section-pad">
      <div className="section-shell">
        <SectionHeading eyebrow="The Swarali touch" title="Little details. Big feelings." />
        <div className="why-grid">
          {whyUs.map(({ icon: Icon, title, text }, index) => (
            <motion.article
              className="why-item"
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.09, duration: 0.5 }}
            >
              <span className="why-icon"><Icon size={21} strokeWidth={1.4} /></span>
              <span className="why-index">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="testimonials section-pad">
      <div className="section-shell">
        <SectionHeading eyebrow="Kind words, soon to be yours" title="The best part is hearing about the memories." />
        <div className="testimonial-grid">
          {testimonials.map((item, index) => (
            <motion.figure
              className="testimonial"
              key={`${index}-${item.event}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="testimonial-stars" aria-label="Sample five-star review">
                {Array.from({ length: 5 }, (_, starIndex) => <Star size={13} fill="currentColor" key={starIndex} />)}
              </div>
              <blockquote>{item.quote}</blockquote>
              <figcaption><strong>{item.name}</strong><span>{item.event}</span></figcaption>
            </motion.figure>
          ))}
        </div>
        <p className="review-note">Sample reviews shown for layout preview — replace with real client feedback.</p>
      </div>
    </section>
  )
}

function Contact({ whatsappUrl }) {
  return (
    <section className="contact section-pad" id="contact">
      <div className="section-shell contact-layout">
        <motion.div className="contact-intro" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="eyebrow">Shall we make it special?</span>
          <h2>Your celebration<br />starts with a hello.</h2>
          <p>Tell us what you’re dreaming of. Send us a message or follow along for a little inspiration.</p>
          <div className="contact-details">
            <a href={`tel:${CONTACT_DETAILS.phone.replace(/[^\d+]/g, '')}`}><Phone size={16} />{CONTACT_DETAILS.phone}</a>
            <a href={CONTACT_DETAILS.location} target="_blank" rel="noreferrer" aria-label="View our location on Google Maps">
              <MapPin size={16} />View our location
            </a>
          </div>
        </motion.div>
        <motion.div
          className="contact-actions"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <a className="contact-channel contact-channel-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">
            <span className="contact-channel-icon"><MessageCircle size={21} /></span>
            <span className="contact-channel-copy">
              <small>For enquiries & bookings</small>
              <strong>Chat with us on WhatsApp</strong>
              <span>Let’s start planning your celebration.</span>
            </span>
            <ArrowRight className="contact-channel-arrow" size={19} />
          </a>
          <a className="contact-channel contact-channel-instagram" href={CONTACT_DETAILS.instagram} target="_blank" rel="noreferrer">
            <span className="contact-channel-icon"><Camera size={21} /></span>
            <span className="contact-channel-copy">
              <small>Follow along for inspiration</small>
              <strong>Find us on Instagram</strong>
              <span>@swarali_event_decors</span>
            </span>
            <ArrowRight className="contact-channel-arrow" size={19} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="section-shell footer-main">
        <a className="brand footer-brand" href="#home" aria-label="Swarali Events home">
          <span className="brand-mark">S</span><span className="brand-copy"><strong>Swarali</strong><small>EVENTS & DECOR</small></span>
        </a>
        <p>Making space for beautiful memories,<br />one celebration at a time.</p>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#services">Services</a><a href="#gallery">Gallery</a><a href="#about">Our story</a><a href="#contact">Contact</a>
        </nav>
        <a className="footer-social" href={CONTACT_DETAILS.instagram} target="_blank" rel="noreferrer" aria-label="Find us on Instagram"><Camera size={17} /></a>
      </div>
      <div className="footer-bottom section-shell">
        <span>© {currentYear} Swarali Events. Made for moments that matter.</span>
        <a href="#home">Back to top <ArrowDown size={14} /></a>
      </div>
    </footer>
  )
}

function App() {
  const whatsappUrl = `https://wa.me/${9912709139}?text=${encodeURIComponent('Hello Swarali Events! I would love to discuss decorating my celebration.')}`

  return (
    <>
      <Navbar whatsappUrl={whatsappUrl} />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <FeaturedEvents />
        <About />
        <WhyChooseUs />
        <Testimonials />
        <Contact whatsappUrl={whatsappUrl} />
      </main>
      <Footer />
      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Book your event on WhatsApp">
        <MessageCircle size={20} /><span>Let’s talk</span>
      </a>
    </>
  )
}

export default App
