import React from 'react'
import { featuredProjects, engineeringProjects, personalInfo } from '../data/portfolioData'
import { useFadeIn } from '../hooks/useFadeIn'
import ProjectPreview from './ProjectPreview'
import './Projects.css'

function FeaturedProjectCard({ project, index }) {
  const isReversed = index % 2 === 1

  return (
    <article className={`featured-project fade-in-child ${isReversed ? 'featured-project--reversed' : ''}`}>
      {/* Mobile-first header shown above preview on small screens */}
      <div className="featured-project__mobile-head">
        <span className="featured-project__kicker">Featured Project 0{index + 1}</span>
        <h3 className="featured-project__title">{project.name}</h3>
        <p className="featured-project__subtitle">{project.subtitle}</p>
      </div>

      <div className="featured-project__media">
        <ProjectPreview project={project} />
      </div>

      <div className="featured-project__content">
        <div className="featured-project__desktop-head">
          <span className="featured-project__kicker">Featured Project 0{index + 1}</span>
          <h3 className="featured-project__title">{project.name}</h3>
          <p className="featured-project__subtitle">{project.subtitle}</p>
        </div>

        <p className="featured-project__desc">{project.description}</p>

        <div className="featured-project__problem">
          <span className="featured-project__label">Problem Solved</span>
          <p>{project.problemSolved}</p>
        </div>

        <div className="featured-project__contributions">
          <span className="featured-project__label">Key Technical Contributions</span>
          <ul>
            {project.contributions.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="featured-project__stack" aria-label="Technology stack">
          {project.stack.map((tech) => (
            <span key={tech} className="project-tag">
              {tech}
            </span>
          ))}
        </div>

        {(project.githubLink || project.liveLink) && (
          <div className="featured-project__links">
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline btn--sm"
              >
                GitHub Repository ↗
              </a>
            )}
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--sm"
              >
                Live Demo ↗
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

function EngineeringWorkCard({ project }) {
  return (
    <article className="eng-card fade-in-child">
      <div className="eng-card__preview">
        <ProjectPreview project={project} />
      </div>

      <div className="eng-card__body">
        <span className="eng-card__kicker">{project.subtitle}</span>
        <h4 className="eng-card__title">{project.name}</h4>
        <p className="eng-card__desc">{project.description}</p>

        <div className="eng-card__problem">
          <span className="featured-project__label">Problem Solved</span>
          <p>{project.problemSolved}</p>
        </div>

        <ul className="eng-card__highlights">
          {project.highlights.map((h, idx) => (
            <li key={idx}>{h}</li>
          ))}
        </ul>

        <div className="eng-card__stack">
          {project.stack.map((tech) => (
            <span key={tech} className="project-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

function Projects() {
  const ref = useFadeIn()

  return (
    <section id="projects" className="projects section section--alt">
      <div className="section__inner">
        <div ref={ref} className="fade-in">
          <div className="section__header">
            <p className="section__tag">Projects &amp; Engineering Work</p>
            <h2 className="section__title">Selected Systems &amp; Products</h2>
            <p className="section__subtitle">
              Full-stack platforms, AI-assisted workflows, and institutional software built with clean architecture and real-world constraints in mind.
            </p>
          </div>

          <div className="featured-projects__list">
            {featuredProjects.map((project, idx) => (
              <FeaturedProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>

          <div className="eng-work">
            <div className="eng-work__header">
              <p className="section__tag">Fellowship Engineering</p>
              <h3 className="eng-work__title">Institutional Systems at CSPIT, CHARUSAT</h3>
            </div>

            <div className="eng-work__grid">
              {engineeringProjects.map((project) => (
                <EngineeringWorkCard key={project.id} project={project} />
              ))}
            </div>
          </div>

          <div className="projects__footer">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline"
            >
              Explore More Repositories on GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
