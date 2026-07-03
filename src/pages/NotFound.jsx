import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section" style={{ paddingTop: 160, textAlign: 'center', minHeight: '70vh' }}>
      <h2>Page not found</h2>
      <p style={{ color: 'var(--cream-dim)', margin: '14px 0 26px' }}>
        This page took a wrong turn on the way to the roastery.
      </p>
      <Link to="/" className="btn btn-primary">Back to home</Link>
    </section>
  )
}
