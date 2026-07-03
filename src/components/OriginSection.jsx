import './origin.css'

const ORIGINS = [
  {
    name: 'Aceh Gayo',
    image: '/img/coffee2.jpg',
    blurb: 'Known for its rich flavor and strong aroma, grown in the highlands of Aceh.',
    mapSrc:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1018156.267933969!2d95.63163002328557!3d4.562912133415314!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30375e32fa10f56f%3A0x3039d80b220cc50!2sKabupaten%20Aceh%20Tengah%2C%20Aceh!5e0!3m2!1sid!2sid!4v1740886324005!5m2!1sid!2sid',
  },
  {
    name: 'Kintamani Bali',
    image: '/img/coffee3.jpg',
    blurb: 'A unique citrus flavor and smooth texture, grown in the Kintamani region of Bali.',
    mapSrc:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d252706.10692654693!2d115.18017615239177!3d-8.249631018990886!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd1f46fa4effc21%3A0x4030bfbca7d2c20!2sKec.%20Kintamani%2C%20Kabupaten%20Bangli%2C%20Bali!5e0!3m2!1sid!2sid!4v1740880730818!5m2!1sid!2sid',
  },
]

export default function OriginSection() {
  return (
    <section className="section origin-section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Coffee origin</span>
          <h2>Grown across the archipelago</h2>
        </div>

        <div className="origin-grid">
          {ORIGINS.map((origin) => (
            <div className="origin-pair" key={origin.name}>
              <div className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <img src={origin.image} alt={origin.name} />
                  </div>
                  <div
                    className="flip-card-back"
                    style={{ backgroundImage: `url(${origin.image})` }}
                  >
                    <div className="flip-card-overlay">
                      <h3>{origin.name} Coffee</h3>
                      <p>{origin.blurb}</p>
                    </div>
                  </div>
                </div>
                <p className="flip-hint">Hover to flip</p>
              </div>

              <div className="origin-map">
                <h3>{origin.name} origin</h3>
                <iframe
                  src={origin.mapSrc}
                  width="100%"
                  height="260"
                  style={{ border: 0, borderRadius: 'var(--radius-md)' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`${origin.name} map`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
