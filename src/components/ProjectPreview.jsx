import React from 'react'

/**
 * Renders a real screenshot when provided, or a clean architectural
 * UI preview tailored to each project's domain.
 */
function ProjectPreview({ project }) {
  if (project.screenshot) {
    return (
      <div className="project-preview project-preview--image">
        <img
          src={project.screenshot}
          alt={`${project.name} application preview`}
          loading="lazy"
        />
      </div>
    )
  }

  return (
    <div className={`project-preview project-preview--${project.previewType || 'default'}`} aria-hidden="true">
      <div className="project-preview__chrome">
        <span className="project-preview__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="project-preview__url">{project.name.toLowerCase().replace(/\s+/g, '-')}.app</span>
      </div>

      {project.previewType === 'safarnama' && (
        <div className="project-preview__canvas">
          <div className="preview-ui-row">
            <div className="preview-pill preview-pill--accent">PostGIS Geospatial</div>
            <div className="preview-pill">FastAPI AI</div>
            <div className="preview-pill">OAuth 2.0</div>
          </div>
          <div className="preview-ui-grid">
            <div className="preview-card-mini">
              <span className="preview-card-mini__kicker">Day 01 · Itinerary</span>
              <strong>Jaipur Heritage Loop</strong>
              <span className="preview-card-mini__meta">3 stops · ₹4,200 est.</span>
            </div>
            <div className="preview-card-mini">
              <span className="preview-card-mini__kicker">Expense Split</span>
              <strong>₹12,850 Tracked</strong>
              <span className="preview-card-mini__meta">4 members synced</span>
            </div>
          </div>
        </div>
      )}

      {project.previewType === 'ecoshield' && (
        <div className="project-preview__canvas">
          <div className="preview-ui-row">
            <div className="preview-pill preview-pill--accent">17 ESG Parameters</div>
            <div className="preview-pill">6 Engines</div>
            <div className="preview-pill">PyMuPDF</div>
          </div>
          <div className="preview-ui-grid">
            <div className="preview-card-mini">
              <span className="preview-card-mini__kicker">PDF Ingestion</span>
              <strong>Structured Extraction</strong>
              <span className="preview-card-mini__meta">Multi-page ESG report</span>
            </div>
            <div className="preview-card-mini">
              <span className="preview-card-mini__kicker">Risk Engine</span>
              <strong>Consistency Audit</strong>
              <span className="preview-card-mini__meta">E · S · G scoring</span>
            </div>
          </div>
        </div>
      )}

      {project.previewType === 'feedback' && (
        <div className="project-preview__canvas">
          <div className="preview-ui-row">
            <div className="preview-pill preview-pill--accent">4-Tier RBAC</div>
            <div className="preview-pill">Sanctum Auth</div>
          </div>
          <div className="preview-ui-grid">
            <div className="preview-card-mini">
              <span className="preview-card-mini__kicker">Anonymous Schema</span>
              <strong>Identity Decoupled</strong>
            </div>
            <div className="preview-card-mini">
              <span className="preview-card-mini__kicker">Analytics</span>
              <strong>Recharts Insights</strong>
            </div>
          </div>
        </div>
      )}

      {project.previewType === 'internship' && (
        <div className="project-preview__canvas">
          <div className="preview-ui-row">
            <div className="preview-pill preview-pill--accent">Guide Allocation</div>
            <div className="preview-pill">Project-ID Grouping</div>
          </div>
          <div className="preview-ui-grid">
            <div className="preview-card-mini">
              <span className="preview-card-mini__kicker">Workflows</span>
              <strong>Approvals &amp; Grading</strong>
            </div>
            <div className="preview-card-mini">
              <span className="preview-card-mini__kicker">Tracking</span>
              <strong>Weekly Reports</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProjectPreview
