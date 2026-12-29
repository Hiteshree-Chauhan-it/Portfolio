import React, { useState } from 'react'
import { certifications } from '../data/portfolioData'
import { useFadeIn } from '../hooks/useFadeIn'
import './Certifications.css'

function Certifications() {
  const [showAll, setShowAll] = useState(false)
  const [pendingNoticeId, setPendingNoticeId] = useState(null)
  const ref = useFadeIn()

  const handleViewCertificate = (cert) => {
    if (cert.pdfAvailable && cert.pdfPath) {
      window.open(cert.pdfPath, '_blank', 'noopener,noreferrer')
      return
    }
    setPendingNoticeId((prev) => (prev === cert.id ? null : cert.id))
  }

  return (
    <section id="certifications" className="certifications section section--alt">
      <div className="section__inner">
        <div ref={ref} className="fade-in">
          <div className="certifications__top">
            <div className="section__header certifications__header">
              <p className="section__tag">Credentials</p>
              <h2 className="section__title">Certifications</h2>
              <p className="section__subtitle">
                Verified coursework across algorithms, data structures, C++, Java, and Python.
              </p>
            </div>

            <button
              type="button"
              className="btn btn--outline"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
            >
              {showAll ? 'Show Compact Row ↑' : 'View All Certifications ↓'}
            </button>
          </div>

          <div
            className={`cert-gallery ${showAll ? 'cert-gallery--grid' : 'cert-gallery--row'}`}
          >
            {certifications.map((cert) => (
              <article key={cert.id} className="cert-card fade-in-child">
                <div className="cert-card__top">
                  <span className="cert-card__badge">{cert.badge}</span>
                  <span className="cert-card__issuer">{cert.issuer}</span>
                </div>

                <h3 className="cert-card__title">{cert.title}</h3>

                <div className="cert-card__footer">
                  {cert.pdfAvailable ? (
                    <a
                      href={cert.pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--outline btn--sm cert-card__btn"
                    >
                      View Certificate ↗
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn btn--outline btn--sm cert-card__btn"
                      onClick={() => handleViewCertificate(cert)}
                    >
                      View Certificate
                    </button>
                  )}

                  {pendingNoticeId === cert.id && !cert.pdfAvailable && (
                    <p className="cert-card__notice" role="status">
                      PDF pending upload ({cert.pdfPath})
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Certifications
