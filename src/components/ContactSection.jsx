import { useState } from 'react'
import './contact.css'

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    e.target.reset()
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="feedback" className="section contact-section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Get in touch</span>
          <h2>Contact & feedback</h2>
        </div>

        <div className="contact-grid">
          <iframe
            className="contact-map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.855626464143!2d107.16818457378085!3d-6.282702461495122!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6985646ea5a3bf%3A0x4c351314eea2ea98!2sPresident%20University%20Student%20Housing!5e0!3m2!1sid!2sid!4v1740886682580!5m2!1sid!2sid"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="JagaD's Coffee location"
          />

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <i className="ri-user-line" />
              <input type="text" placeholder="Full name" required />
            </div>
            <div className="input-group">
              <i className="ri-mail-line" />
              <input type="email" placeholder="Email" required />
            </div>
            <div className="input-group">
              <i className="ri-smartphone-line" />
              <input type="tel" placeholder="Phone number" />
            </div>
            <div className="input-group">
              <i className="ri-star-smile-line" />
              <select defaultValue="" required>
                <option value="" disabled>Choose a rating</option>
                <option value="1">1 – Poor</option>
                <option value="2">2 – Fair</option>
                <option value="3">3 – Good</option>
                <option value="4">4 – Very good</option>
                <option value="5">5 – Excellent</option>
              </select>
            </div>
            <div className="input-group">
              <i className="ri-chat-3-line" />
              <textarea placeholder="Message" rows="4" required />
            </div>
            <button type="submit" className="btn btn-primary">
              {submitted ? 'Sent — thank you!' : 'Submit'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
