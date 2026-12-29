import React from 'react'
import { beyondCode } from '../data/portfolioData'
import { useFadeIn } from '../hooks/useFadeIn'
import './BeyondCode.css'

function BeyondCode() {
  const ref = useFadeIn()

  return (
    <section id="beyond-code" className="beyond-code section">
      <div className="section__inner">
        <div ref={ref} className="fade-in">
          <div className="section__header">
            <p className="section__tag">Leadership &amp; Extracurriculars</p>
            <h2 className="section__title">Beyond Code</h2>
            <p className="section__subtitle">
              Leading event media teams, coordinating departmental athletics, and building under pressure at national hackathons.
            </p>
          </div>

          <div className="beyond-grid">
            {/* Leadership Cards */}
            {beyondCode.leadership.map((item) => (
              <article key={item.id} className="beyond-card fade-in-child">
                {item.photo && (
                  <div className="beyond-card__photo">
                    <img src={item.photo} alt={`${item.role} at ${item.organization}`} loading="lazy" />
                  </div>
                )}
                <div className="beyond-card__body">
                  <span className="beyond-card__org">{item.organization}</span>
                  <h3 className="beyond-card__role">{item.role}</h3>
                  <p className="beyond-card__desc">{item.description}</p>
                  <ul className="beyond-card__highlights">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}

            {/* Hackathons Editorial Feature Card */}
            <article className="beyond-card beyond-card--hackathons fade-in-child">
              <div className="beyond-card__body">
                <span className="beyond-card__org">Competitive Prototyping</span>
                <h3 className="beyond-card__role">{beyondCode.hackathons.highlight}</h3>
                <p className="beyond-card__desc">{beyondCode.hackathons.summary}</p>
                <div className="beyond-hackathons__list" aria-label="Hackathons participated">
                  {beyondCode.hackathons.events.map((ev) => (
                    <span key={ev} className="beyond-hackathon-pill">
                      {ev}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BeyondCode
