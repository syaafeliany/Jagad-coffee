import { Link, Navigate, useLocation } from 'react-router-dom'
import './confirmation.css'

export default function OrderConfirmation() {
  const { state } = useLocation()
  const order = state?.order

  if (!order) {
    return <Navigate to="/" replace />
  }

  return (
    <section className="section confirmation-page">
      <div className="container confirmation-card">
        <i className="ri-checkbox-circle-fill confirmation-icon" />
        <h2>Order placed</h2>
        <p>Thanks, {order.customer.name}. Your order is on its way to the kitchen.</p>
        <div className="confirmation-id">Order ID: {order.id}</div>
        <Link to="/" className="btn btn-primary">Back to home</Link>
      </div>
    </section>
  )
}
