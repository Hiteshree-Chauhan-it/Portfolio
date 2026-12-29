import React from 'react'
import { personalInfo } from '../data/portfolioData'
import './Hero.css'

function Hero() {
  return (
    <section id="hero" className="hero section">
      <div className="hero__inner section__inner">
        {/* Left: Editorial Typography & CTAs */}
        <div className="hero__content">
          <div className="hero__status">
            <span className="hero__status-dot" aria-hidden="true" />
            <span>{personalInfo.availability}</span>
          </div>

          <p className="hero__greeting">Hello, I&apos;m</p>

          <h1 className="hero__name">{personalInfo.name}</h1>

          <p className="hero__role">{personalInfo.roleLine}</p>

          <p className="hero__intro">{personalInfo.headlineIntro}</p>

          {/* Technical Interests */}
          <div className="hero__interests" aria-label="Technical interests">
            <span className="hero__interests-label">Focus Areas</span>
            <ul className="hero__interests-list">
              {personalInfo.interests.map((interest) => (
                <li key={interest} className="hero__interest-chip">
                  {interest}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Buttons */}
          <div className="hero__cta">
            <a href="#projects" className="btn btn--primary">
              Explore My Work →
            </a>
            <a
              href={personalInfo.resumeLink}
              className="btn btn--outline"
              target="_blank"
              rel="noopener noreferrer"
              download="Hiteshree_Chauhan_Resume.pdf"
            >
              Download Resume ↓
            </a>
          </div>

          {/* Social Links */}
          <div className="hero__social" aria-label="Social profiles">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
            >
              GitHub ↗
            </a>
            <span className="hero__social-dot" aria-hidden="true">·</span>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
            >
              LinkedIn ↗
            </a>
            <span className="hero__social-dot" aria-hidden="true">·</span>
            <a
              href={personalInfo.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
            >
              LeetCode ↗
            </a>
            <span className="hero__social-dot" aria-hidden="true">·</span>
            <a
              href={`mailto:${personalInfo.email}`}
              className="hero__social-link"
            >
              Email
            </a>
          </div>
        </div>

        {/* Right: Abstract Geometric & Orbit Monogram Illustration */}
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__orbit-frame">
            <svg
              className="hero__orbit-svg"
              viewBox="0 0 360 360"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer subtle dashed orbit */}
              <circle
                cx="180"
                cy="180"
                r="164"
                stroke="currentColor"
                strokeOpacity="0.18"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              {/* Tilted elliptical orbit 1 */}
              <ellipse
                cx="180"
                cy="180"
                rx="150"
                ry="76"
                transform="rotate(-24 180 180)"
                stroke="currentColor"
                strokeOpacity="0.24"
                strokeWidth="1.2"
              />
              {/* Tilted elliptical orbit 2 */}
              <ellipse
                cx="180"
                cy="180"
                rx="142"
                ry="68"
                transform="rotate(34 180 180)"
                stroke="currentColor"
                strokeOpacity="0.18"
                strokeWidth="1.2"
              />
              {/* Inner architectural ring */}
              <circle
                cx="180"
                cy="180"
                r="102"
                stroke="currentColor"
                strokeOpacity="0.28"
                strokeWidth="1.2"
              />
              {/* Orbiting nodes */}
              <circle className="hero__node hero__node--1" cx="318" cy="122" r="5" />
              <circle className="hero__node hero__node--2" cx="62" cy="242" r="4" />
              <circle className="hero__node hero__node--3" cx="242" cy="36" r="3.5" />
            </svg>

            {/* Center Monogram Card */}
            <div className="hero__monogram">
              <span className="hero__monogram-letters">{personalInfo.avatarInitials}</span>
              <span className="hero__monogram-caption">B.Tech IT &apos;28</span>
            </div>

            {/* Subtle editorial coordinate tags */}
            <div className="hero__geo-badge hero__geo-badge--top">
              <span>Full-Stack</span>
            </div>
            <div className="hero__geo-badge hero__geo-badge--bottom">
              <span>Open Source · Top 3.1%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
