import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  ['Home', '#home'],
  ['Services', '#services'],
  ['Gallery', '#gallery'],
  ['Our Story', '#about'],
  ['Contact', '#contact'],
]

export default function Navbar({ whatsappUrl }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24)
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-is-open' : ''}`}>
      <div className="header-inner">
        <a className="brand" href="#home" aria-label="Swarali Events home" onClick={closeMenu}>
          <span className="brand-mark">S</span>
          <span className="brand-copy"><strong>Swarali</strong><small>EVENTS & DECOR</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <a className="header-book" href={whatsappUrl} target="_blank" rel="noreferrer">
          Book your date <ArrowUpRight size={15} />
        </a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      <nav className={`mobile-nav${menuOpen ? ' mobile-nav-open' : ''}`} aria-label="Mobile navigation" aria-hidden={!menuOpen} inert={!menuOpen}>
        {links.map(([label, href], index) => <a href={href} key={href} onClick={closeMenu}><span>0{index + 1}</span>{label}</a>)}
        <a className="mobile-book" href={whatsappUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>Book your date <ArrowUpRight size={16} /></a>
        <p>Thoughtful celebrations, beautifully made.</p>
      </nav>
    </header>
  )
}
