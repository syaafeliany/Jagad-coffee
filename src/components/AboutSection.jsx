import './about.css'

const POINTS = [
  'Authentic Indonesian coffee, sourced from the best regions.',
  'Freshly roasted and delivered at peak aroma and taste.',
  'Seamless ordering — easy, fast, and secure.',
  'We support local farmers through ethical, fair-trade sourcing.',
]

export default function AboutSection() {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <div>
          <span className="eyebrow">Why choose us</span>
          <h2>Why JagaD's Coffee?</h2>
          <p className="about-lead">
            Because every sip tells a story. We carefully select the best Indonesian coffee
            beans, ensuring authenticity, freshness, and a truly delightful experience for every
            coffee lover.
          </p>
          <ul className="about-points">
            {POINTS.map((point) => (
              <li key={point}>
                <i className="ri-checkbox-circle-fill" /> {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="about-image">
          <img src="/img/whyus.jpg" alt="Barista preparing coffee at JagaD's" />
        </div>
      </div>
    </section>
  )
}
