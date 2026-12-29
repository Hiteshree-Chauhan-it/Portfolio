import React, { useState } from 'react'
import { useIsDarkTheme } from '../hooks/useIsDarkTheme'
import { leetcodeBaseline } from '../../../data/portfolioData'

export default function LeetCodeActivity() {
  const isDark = useIsDarkTheme()
  const [imgError, setImgError] = useState(false)

  const cardTheme = isDark ? 'dark' : 'light'
  const cardUrl = `https://leetcard.jacoblin.cool/${leetcodeBaseline.username}?theme=${cardTheme}&font=DM%20Sans&ext=heatmap`

  return (
    <div>
      <div className="ca-panel__header">
        <div className="ca-panel__title-group">
          <div className="ca-panel__icon-title">
            <span className="ca-lc-badge" aria-hidden="true">
              {'{}'}
            </span>
            <h3 className="ca-panel__title">LeetCode Activity</h3>
          </div>
          <p className="ca-panel__desc">
            @{leetcodeBaseline.username} · {leetcodeBaseline.problemsSolved} problems solved (resume baseline)
          </p>
        </div>

        <div className="ca-panel__actions">
          <a
            href={leetcodeBaseline.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary btn--sm"
          >
            LeetCode Profile ↗
          </a>
        </div>
      </div>

      {/* Baseline summary bar */}
      <div className="ca-lc-baseline">
        <div className="ca-lc-baseline__item">
          <span className="ca-lc-baseline__value">{leetcodeBaseline.problemsSolved}</span>
          <span className="ca-lc-baseline__label">Problems Solved (Baseline)</span>
        </div>
        <div className="ca-lc-baseline__item">
          <span className="ca-lc-baseline__meta">{leetcodeBaseline.lastUpdated}</span>
          <span className="ca-lc-baseline__label">Data Source</span>
        </div>
      </div>

      {!imgError ? (
        <div className="ca-card">
          <div className="ca-card__inner" style={{ padding: 'var(--space-sm)' }}>
            <img
              src={cardUrl}
              alt={`LeetCode difficulty stats and activity heatmap for ${leetcodeBaseline.username}`}
              className="ca-lc-card-img"
              loading="lazy"
              onError={() => setImgError(true)}
            />
          </div>
        </div>
      ) : (
        <div className="ca-fallback" role="status">
          <p className="ca-fallback__title">Live LeetCode card is currently unavailable.</p>
          <p className="ca-fallback__desc">
            Verified baseline: <strong>{leetcodeBaseline.problemsSolved}</strong> algorithmic problems solved in C++ &amp; Java.
            Visit the LeetCode profile directly for live difficulty breakdowns and recent submissions.
          </p>
          <span className="ca-fallback__meta">Last updated: {leetcodeBaseline.lastUpdated}</span>
        </div>
      )}
    </div>
  )
}
