import React, { useState, useEffect } from 'react'

const links = [
  { label: 'About',    href: '#about'    },
  { label: 'Why Join', href: '#why-join' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'FAQ',      href: '#faq'      },
  { label: 'Contact',  href: '#contact'  },
]

export default function Navbar() {
  const [open,     setOpen]     = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'navbar-glass py-2' : 'py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#top" className="flex items-center gap-2" onClick={close}>
          <img
            src="/images/atlas-white.png"
            alt="ATLAS"
            className="h-9 w-auto"
          />
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-aqua-light hover:text-white text-sm font-medium tracking-wide transition-colors duration-200"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="https://forms.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex btn-primary text-sm"
        >
          <span><i className="fa-solid fa-anchor mr-2" />Register Now</span>
        </a>

        {/* Hamburger */}
        <button
          className="md:hidden text-aqua-light p-2"
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'} text-xl`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ background: 'rgba(7,30,51,0.95)', backdropFilter: 'blur(16px)' }}
      >
        <ul className="flex flex-col gap-1 px-6 py-4">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={close}
                className="block py-3 text-aqua-light hover:text-white font-medium border-b border-white/5 transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a
              href="https://forms.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary block text-center text-sm"
              onClick={close}
            >
              <span><i className="fa-solid fa-anchor mr-2" />Register Now</span>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}