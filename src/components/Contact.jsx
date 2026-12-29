import React, { useState } from 'react'
import { personalInfo } from '../data/portfolioData'
import { useFadeIn } from '../hooks/useFadeIn'
import './Contact.css'

function ContactInfoCard({ label, value, href }) {
  const isExternal = href.startsWith('http')
  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className="contact__info-card"
    >
      <span className="contact__info-label">{label}</span>
      <span className="contact__info-value">{value}</span>
    </a>
  )
}

function validateForm(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Please enter your name.'
  if (!form.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!form.subject.trim()) errors.subject = 'Please enter a subject.'
  if (!form.message.trim() || form.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).'
  }
  return errors
}

function Contact() {
  const ref = useFadeIn()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const mailtoHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    form.subject.trim() || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Hiteshree,\n\n${form.message.trim()}\n\nBest,\n${form.name.trim()} (${form.email.trim()})`
  )}`

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validateForm(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('https://formspree.io/f/xaqlnvlk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      })

      if (res.ok) {
        setStatus('sent')
        setForm({ name: '', email: '', subject: '', message: '' })
        setErrors({})
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="contact section">
      <div className="section__inner">
        <div ref={ref} className="contact__grid fade-in">
          {/* Left: Heading & Direct Channels */}
          <div className="contact__left fade-in-child">
            <p className="section__tag">Contact</p>
            <h2 className="section__title">
              Have an interesting opportunity or project in mind?
            </h2>
            <p className="contact__intro">
              I&apos;m always open to meaningful collaborations, software engineering opportunities and conversations about technology.
            </p>

            <div className="contact__info-list">
              <ContactInfoCard
                label="Email"
                value={personalInfo.email}
                href={`mailto:${personalInfo.email}`}
              />
              <ContactInfoCard
                label="Phone"
                value={personalInfo.phone}
                href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
              />
              <ContactInfoCard
                label="LinkedIn"
                value="linkedin.com/in/hiteshree-chauhan-144543331"
                href={personalInfo.linkedin}
              />
              <ContactInfoCard
                label="GitHub"
                value="github.com/Hiteshree-Chauhan-it"
                href={personalInfo.github}
              />
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="contact__right fade-in-child">
            {status === 'sent' ? (
              <div className="contact__success" role="status">
                <span className="contact__success-badge">Delivered</span>
                <h3>Message Sent</h3>
                <p>Thank you for reaching out. I&apos;ll get back to you soon.</p>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() => setStatus('idle')}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__row">
                  <div className="contact__field">
                    <label htmlFor="contact-name" className="contact__label">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={`contact__input ${errors.name ? 'contact__input--error' : ''}`}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <span className="contact__error">{errors.name}</span>}
                  </div>

                  <div className="contact__field">
                    <label htmlFor="contact-email" className="contact__label">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`contact__input ${errors.email ? 'contact__input--error' : ''}`}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <span className="contact__error">{errors.email}</span>}
                  </div>
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-subject" className="contact__label">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="SWE Internship / Project Collaboration"
                    className={`contact__input ${errors.subject ? 'contact__input--error' : ''}`}
                    aria-invalid={Boolean(errors.subject)}
                  />
                  {errors.subject && <span className="contact__error">{errors.subject}</span>}
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-message" className="contact__label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Share details about the role, project, or conversation..."
                    className={`contact__input contact__textarea ${errors.message ? 'contact__input--error' : ''}`}
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && <span className="contact__error">{errors.message}</span>}
                </div>

                <div className="contact__actions">
                  <button
                    type="submit"
                    className="btn btn--primary contact__submit"
                    disabled={status === 'sending'}
                  >
                    {status === 'sending' ? 'Sending...' : 'Send Message →'}
                  </button>

                  <a href={mailtoHref} className="btn btn--outline btn--sm">
                    Open in Email App ↗
                  </a>
                </div>

                {status === 'error' && (
                  <div className="contact__submit-error" role="alert">
                    Could not send via the form service right now. Please use{' '}
                    <a href={mailtoHref}>Open in Email App</a> or email{' '}
                    <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a> directly.
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
