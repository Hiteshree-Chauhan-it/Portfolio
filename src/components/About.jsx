import React from 'react'
import { aboutData, personalInfo } from '../data/portfolioData'
import { useFadeIn } from '../hooks/useFadeIn'
import './About.css'

function About() {
  const ref = useFadeIn()

  return (
    <section id="about" className="about section section--alt">
      <div className="section__inner">
        <div ref={ref} className="about__grid fade-in">
          {/* Left: Narrative + Education/Location info row */}
          <div className="about__text fade-in-child">
            <p className="section__tag">About Me</p>
            <h2 className="section__title">{aboutData.heading}</h2>

            <div className="about__paragraphs">
              {aboutData.paragraphs.map((para, i) => (
                <p key={i} className="about__para">
                  {para}
                </p>
              ))}
            </div>

            <div className="about__meta-row">
              <div className="about__meta-item">
                <span className="about__meta-label">Education</span>
                <span className="about__meta-value">{personalInfo.educationShort}</span>
              </div>
              <div className="about__meta-item">
                <span className="about__meta-label">Location</span>
                <span className="about__meta-value">{personalInfo.location}</span>
              </div>
            </div>
          </div>

          {/* Right: 4 Statistic Cards (no fake animated counters) */}
          <div className="about__stats fade-in-child">
            {aboutData.stats.map((stat) => (
              <div key={stat.label} className="about__stat-card">
                <span className="about__stat-value">{stat.value}</span>
                <span className="about__stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
