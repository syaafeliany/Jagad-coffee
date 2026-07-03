import './events.css'

const EVENTS = [
  {
    title: 'Grand Opening Discount',
    image: '/img/grand_opening.jpeg',
    blurb: 'Join us for our grand opening and enjoy exclusive discounts on all items.',
  },
  {
    title: '3.3 Discount',
    image: '/img/sale.webp',
    blurb: "Don't miss out on our special 3.3 discount event. Great deals await.",
  },
  {
    title: 'Coming Soon Discount',
    image: '/img/coming_soon.jpeg',
    blurb: 'Stay tuned for our upcoming discount event. Exciting offers are on the way.',
  },
]

export default function EventSection() {
  return (
    <section id="events" className="section events-section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">What's happening</span>
          <h2>Events at JagaD's</h2>
        </div>

        <div className="events-grid">
          {EVENTS.map((event) => (
            <article className="event-card" key={event.title}>
              <img src={event.image} alt={event.title} loading="lazy" />
              <div className="event-body">
                <h3>{event.title}</h3>
                <p>{event.blurb}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
