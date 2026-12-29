import React, { useState, useEffect, useRef } from 'react'
import { navLinks, moreNavLinks, personalInfo } from '../data/portfolioData'
import './Navbar.css'

const ALL_SECTION_IDS = [
  'hero',
  'about',
  'experience',
  'projects',
  'skills',
  'coding',
  'certifications',
  'beyond-code',
  'education',
  'contact',
]

function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [activeId, setActiveId] = useState('hero')
  const moreRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Scroll-spy for active section highlighting
  useEffect(() => {
    const sections = ALL_SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  // Close mobile menu on desktop resize & outside click for More dropdown
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false)
    }
    const handleClickOutside = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false)
      }
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMoreOpen(false)
        setMenuOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleLinkClick = (href) => {
    const id = href.replace('#', '')
    setActiveId(id)
    setMenuOpen(false)
    setMoreOpen(false)
  }

  const isMoreActive = moreNavLinks.some(
    (item) => item.href.replace('#', '') === activeId
  )

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        {/* Left: Minimal wordmark */}
        <a
          href="#hero"
          className="navbar__logo"
          onClick={() => handleLinkClick('#hero')}
        >
          {personalInfo.firstName}
          <span className="navbar__logo-dot">.</span>
        </a>

        {/* Center: Desktop navigation */}
        <nav className="navbar__nav" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const id = link.href.replace('#', '')
            const isActive = activeId === id
            return (
              <a
                key={link.href}
                href={link.href}
                className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                onClick={() => handleLinkClick(link.href)}
              >
                {link.label}
              </a>
            )
          })}

          {/* More dropdown */}
          <div className="navbar__more" ref={moreRef}>
            <button
              type="button"
              className={`navbar__link navbar__more-btn ${isMoreActive ? 'navbar__link--active' : ''}`}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              onClick={() => setMoreOpen((prev) => !prev)}
            >
              More
              <svg
                className={`navbar__chevron ${moreOpen ? 'navbar__chevron--open' : ''}`}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            {moreOpen && (
              <div className="navbar__dropdown" role="menu">
                {moreNavLinks.map((item) => {
                  const id = item.href.replace('#', '')
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      className={`navbar__dropdown-link ${activeId === id ? 'navbar__dropdown-link--active' : ''}`}
                      onClick={() => handleLinkClick(item.href)}
                    >
                      {item.label}
                    </a>
                  )
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Right: Resume + Theme toggle + Mobile menu trigger */}
        <div className="navbar__actions">
          <a
            href={personalInfo.resumeLink}
            className="btn btn--outline btn--sm navbar__resume-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume ↗
          </a>

          <button
            type="button"
            className="navbar__theme-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <>
          <div
            className="navbar__backdrop"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <nav className="navbar__mobile-drawer" aria-label="Mobile navigation">
            <div className="navbar__mobile-links">
              {[...navLinks, ...moreNavLinks].map((link) => {
                const id = link.href.replace('#', '')
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`navbar__mobile-link ${activeId === id ? 'navbar__mobile-link--active' : ''}`}
                    onClick={() => handleLinkClick(link.href)}
                  >
                    {link.label}
                  </a>
                )
              })}
            </div>
            <div className="navbar__mobile-footer">
              <a
                href={personalInfo.resumeLink}
                className="btn btn--primary navbar__mobile-resume"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                Download Resume ↗
              </a>
            </div>
          </nav>
        </>
      )}
    </header>
  )
}

export default Navbar
