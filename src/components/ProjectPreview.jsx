import React from 'react'

/**
 * Renders a real screenshot when provided, or a clean architectural
 * product preview tailored to each project's domain.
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
    <div
      className={`project-preview project-preview--${project.previewType || 'default'}`}
      aria-hidden="true"
    >
      <div className="project-preview__chrome">
        <span className="project-preview__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="project-preview__url">
          {project.name.toLowerCase().replace(/\s+/g, '-')}.app
        </span>
        <span className="project-preview__badge">Architecture</span>
      </div>

      {project.previewType === 'safarnama' && (
        <div className="project-preview__canvas">
          <div className="preview-ui-row">
            <span className="preview-pill preview-pill--accent">PostGIS Geospatial</span>
            <span className="preview-pill">FastAPI AI</span>
            <span className="preview-pill">JWT + OAuth</span>
          </div>
          <div className="preview-ui-grid">
            <div className="preview-card-mini">
              <span className="preview-card-mini__kicker">Day 01 · Itinerary</span>
              <strong>Jaipur Heritage Loop</strong>
              <span className="preview-card-mini__meta">Editable AI route · 3 stops</span>
            </div>
            <div className="preview-card-mini">
              <span className="preview-card-mini__kicker">Expense &amp; Auth</span>
              <strong>Split &amp; Moderation</strong>
              <span className="preview-card-mini__meta">Docker + GitHub Actions</span>
            </div>
          </div>
        </div>
      )}

      {project.previewType === 'ecoshield' && (
        <div className="project-preview__canvas">
          <div className="preview-ui-row">
            <span className="preview-pill preview-pill--accent">17 ESG Parameters</span>
            <span className="preview-pill">6 Analysis Engines</span>
            <span className="preview-pill">PyMuPDF</span>
          </div>
          <div className="preview-ui-grid">
            <div className="preview-card-mini">
              <span className="preview-card-mini__kicker">PDF Ingestion</span>
              <strong>Structured Extraction</strong>
              <span className="preview-card-mini__meta">Large report parsing</span>
            </div>
            <div className="preview-card-mini">
              <span className="preview-card-mini__kicker">Risk Scoring</span>
              <strong>Greenwashing Audit</strong>
              <span className="preview-card-mini__meta">FastAPI + React REST</span>
            </div>
          </div>
        </div>
      )}

      {project.previewType === 'feedback' && (
        <div className="project-preview__canvas">
          <div className="preview-ui-row">
            <span className="preview-pill preview-pill--accent">4-Tier RBAC</span>
            <span className="preview-pill">Sanctum Auth</span>
          </div>
          <div className="preview-ui-grid">
            <div className="preview-card-mini">
              <span className="preview-card-mini__kicker">Privacy Schema</span>
              <strong>Identity Decoupled</strong>
              <span className="preview-card-mini__meta">Student anonymity preserved</span>
            </div>
            <div className="preview-card-mini">
              <span className="preview-card-mini__kicker">Analytics</span>
              <strong>Recharts Dashboards</strong>
              <span className="preview-card-mini__meta">HOD &amp; Super Admin views</span>
            </div>
          </div>
        </div>
      )}

      {project.previewType === 'internship' && (
        <div className="project-preview__canvas">
          <div className="preview-ui-row">
            <span className="preview-pill preview-pill--accent">Guide Allocation</span>
            <span className="preview-pill">Project-ID Grouping</span>
          </div>
          <div className="preview-ui-grid">
            <div className="preview-card-mini">
              <span className="preview-card-mini__kicker">Workflows</span>
              <strong>Approvals &amp; Grading</strong>
              <span className="preview-card-mini__meta">Replaces manual email/Drive</span>
            </div>
            <div className="preview-card-mini">
              <span className="preview-card-mini__kicker">Tracking</span>
              <strong>Weekly Reports</strong>
              <span className="preview-card-mini__meta">Automated cohort grouping</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProjectPreview
