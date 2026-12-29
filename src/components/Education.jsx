import React from 'react'
import { education } from '../data/portfolioData'
import { useFadeIn } from '../hooks/useFadeIn'
import './Education.css'

function Education() {
  const ref = useFadeIn()

  return (
    <section id="education" className="education section section--alt">
      <div className="section__inner">
        <div ref={ref} className="fade-in">
          <div className="section__header">
            <p className="section__tag">Academic Background</p>
            <h2 className="section__title">Education</h2>
          </div>

          <article className="education__card fade-in-child">
            <div className="education__main">
              <span className="education__period">{education.period}</span>
              <h3 className="education__degree">{education.degree}</h3>
              <p className="education__institution">{education.institution}</p>
            </div>
            <div className="education__meta">
              <span className="education__location">{education.location}</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Education
