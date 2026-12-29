import React from 'react'
import GitHubActivity from './components/GitHubActivity'
import LeetCodeActivity from './components/LeetCodeActivity'
import { useFadeIn } from '../../hooks/useFadeIn'
import './Codingactivity.css'

export default function ActivityContainer() {
  const ref = useFadeIn()

  return (
    <section id="coding" className="ca-section section">
      <div className="section__inner">
        <div ref={ref} className="fade-in">
          <div className="section__header">
            <p className="section__tag">Coding Activity</p>
            <h2 className="section__title">GitHub &amp; LeetCode</h2>
            <p className="section__subtitle">
              Open-source contributions, commit consistency, and algorithmic problem solving.
            </p>
          </div>

          <div className="ca-panels">
            <div className="ca-panel-box fade-in-child">
              <GitHubActivity />
            </div>

            <div className="ca-panel-box fade-in-child">
              <LeetCodeActivity />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
