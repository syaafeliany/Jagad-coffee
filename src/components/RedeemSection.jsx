import { useState } from 'react'
import { redeemVoucher } from '../services/api.js'
import './redeem.css'

export default function RedeemSection() {
  const [code, setCode] = useState('')
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    const result = await redeemVoucher(code)
    setStatus(result)
    setLoading(false)
  }

  return (
    <section id="redeem" className="section redeem-section">
      <div className="container redeem-card">
        <span className="eyebrow">Loyalty</span>
        <h2>Redeem your voucher</h2>
        <p>Enter your voucher code below and enjoy a special discount on your next coffee.</p>

        <form className="redeem-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter voucher code…"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary" disabled={loading || !code}>
            {loading ? 'Checking…' : 'Redeem now'}
          </button>
        </form>

        {status && (
          <p className={status.ok ? 'redeem-status ok' : 'redeem-status error'}>
            {status.ok
              ? `Voucher applied — ${status.discountPercent}% off your next order.`
              : status.message}
          </p>
        )}
        <p className="redeem-hint">Try: JAGAD10, WELCOME15, or GAYO20</p>
      </div>
    </section>
  )
}
