import React, { useState } from 'react'
import { experiences } from '../data/portfolioData'
import { useFadeIn } from '../hooks/useFadeIn'
import './Experience.css'

function ExperienceCard({ exp, defaultExpanded }) {
  const [expanded, setExpanded] = useState(defaultExpanded)

  return (
    <article className="exp-item fade-in-child">
      <div className="exp-item__marker" aria-hidden="true">
        <span className="exp-item__dot" />
      </div>

      <div className={`exp-card ${expanded ? 'exp-card--expanded' : ''}`}>
        <div className="exp-card__header">
          <div>
            <div className="exp-card__meta">
              <span className="exp-card__type">{exp.type}</span>
              <span className="exp-card__period">{exp.period}</span>
            </div>
            <h3 className="exp-card__role">{exp.role}</h3>
            <p className="exp-card__org">{exp.organization}</p>
          </div>

          <button
            type="button"
            className="exp-card__toggle"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-controls={`exp-details-${exp.id}`}
          >
            <span>{expanded ? 'Hide details' : 'View contributions'}</span>
            <svg
              className={`exp-card__chevron ${expanded ? 'exp-card__chevron--open' : ''}`}
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>

        <p className="exp-card__summary">{exp.summary}</p>

        {/* Expandable Details */}
        {expanded && (
          <div id={`exp-details-${exp.id}`} className="exp-card__details">
            <ul className="exp-card__highlights">
              {exp.highlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            {exp.examples && (
              <div className="exp-card__examples">
                <span className="exp-card__examples-label">Contribution Examples</span>
                <div className="exp-card__examples-list">
                  {exp.examples.map((ex) => (
                    <span key={ex} className="exp-card__example-pill">
                      {ex}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {exp.githubLink && (
              <div className="exp-card__actions">
                <a
                  href={exp.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline btn--sm"
                >
                  View GitHub Profile ↗
                </a>
              </div>
            )}
          </div>
        )}

        {/* Tech Stack Tags */}
        <div className="exp-card__stack" aria-label="Technologies used">
          {exp.stack.map((tech) => (
            <span key={tech} className="exp-card__tag">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

function Experience() {
  const ref = useFadeIn()

  return (
    <section id="experience" className="experience section">
      <div className="section__inner">
        <div ref={ref} className="fade-in">
          <div className="section__header">
            <p className="section__tag">Experience</p>
            <h2 className="section__title">Engineering &amp; Open-Source Journey</h2>
            <p className="section__subtitle">
              Hands-on software engineering across institutional web platforms and global open-source collaboration.
            </p>
          </div>

          <div className="exp-timeline">
            {experiences.map((exp, index) => (
              <ExperienceCard
                key={exp.id}
                exp={exp}
                defaultExpanded={index === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
