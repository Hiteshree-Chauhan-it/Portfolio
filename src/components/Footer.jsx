import React from 'react'
import { personalInfo, navLinks, moreNavLinks } from '../data/portfolioData'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner section__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#hero" className="footer__logo">
              {personalInfo.firstName}
              <span>.</span>
            </a>
            <p className="footer__tagline">
              Software Developer · Full-Stack Engineer · Open-Source Contributor
            </p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            {[...navLinks, ...moreNavLinks].map((item) => (
              <a key={item.href} href={item.href} className="footer__nav-link">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {currentYear} {personalInfo.name}. Crafted with React &amp; Vite.
          </p>

          <div className="footer__socials">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
            >
              GitHub ↗
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
            >
              LinkedIn ↗
            </a>
            <a
              href={personalInfo.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
            >
              LeetCode ↗
            </a>
            <a href={`mailto:${personalInfo.email}`} className="footer__social-link">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
