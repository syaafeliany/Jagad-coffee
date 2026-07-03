import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { placeOrder } from '../services/api.js'
import './checkout.css'

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: user?.name || '',
    address: '',
    phone: '',
    payment: 'cash',
  })
  const [submitting, setSubmitting] = useState(false)

  if (items.length === 0) {
    return <Navigate to="/cart" replace />
  }

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    const order = await placeOrder({
      customer: form,
      items,
      subtotal,
      userId: user?.id ?? null,
    })
    clearCart()
    navigate('/order-confirmation', { state: { order } })
  }

  return (
    <section className="section checkout-page">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Almost there</span>
          <h2>Checkout</h2>
        </div>

        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <label>
              Full name
              <input name="name" value={form.name} onChange={handleChange} required />
            </label>
            <label>
              Delivery address
              <textarea name="address" value={form.address} onChange={handleChange} required rows="3" />
            </label>
            <label>
              Phone number
              <input name="phone" value={form.phone} onChange={handleChange} required />
            </label>
            <fieldset>
              <legend>Payment method</legend>
              <label className="radio">
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={form.payment === 'cash'}
                  onChange={handleChange}
                />
                Cash on delivery
              </label>
              <label className="radio">
                <input
                  type="radio"
                  name="payment"
                  value="transfer"
                  checked={form.payment === 'transfer'}
                  onChange={handleChange}
                />
                Bank transfer
              </label>
            </fieldset>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Placing order…' : 'Place order'}
            </button>
          </form>

          <aside className="checkout-summary">
            <h3>Order summary</h3>
            <ul>
              {items.map((item) => (
                <li key={item.id}>
                  <span>{item.name} × {item.quantity}</span>
                  <span>Rp {(item.price * item.quantity).toLocaleString('id-ID')}</span>
                </li>
              ))}
            </ul>
            <div className="checkout-total">
              <span>Total</span>
              <span>Rp {subtotal.toLocaleString('id-ID')}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
