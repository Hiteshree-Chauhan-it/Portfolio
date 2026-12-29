import React from 'react'
import { skillCategories } from '../data/portfolioData'
import { useFadeIn } from '../hooks/useFadeIn'
import './Skills.css'

function Skills() {
  const ref = useFadeIn()

  return (
    <section id="skills" className="skills section">
      <div className="section__inner">
        <div ref={ref} className="fade-in">
          <div className="section__header">
            <p className="section__tag">Technical Skills</p>
            <h2 className="section__title">Stack &amp; Computer Science Foundations</h2>
            <p className="section__subtitle">
              Languages, frameworks, databases, libraries, tools, and core CS concepts I build with.
            </p>
          </div>

          <div className="skills-categories">
            {skillCategories.map((group) => (
              <div key={group.category} className="skill-group fade-in-child">
                <h3 className="skill-group__title">{group.category}</h3>
                <ul className="skill-group__list">
                  {group.items.map((skill) => (
                    <li key={skill.name} className="skill-pill">
                      <span className="skill-pill__icon" aria-hidden="true">
                        {skill.icon}
                      </span>
                      <span className="skill-pill__name">{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
