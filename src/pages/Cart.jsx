import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import './cart.css'

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal } = useCart()
  const navigate = useNavigate()

  return (
    <section className="section cart-page">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Your order</span>
          <h2>Cart</h2>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty. Time to pick a favorite from the menu.</p>
            <Link to="/#menu" className="btn btn-primary">Browse menu</Link>
          </div>
        ) : (
          <div className="cart-layout">
            <ul className="cart-list">
              {items.map((item) => (
                <li key={item.id} className="cart-row">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-row-info">
                    <h3>{item.name}</h3>
                    <span>Rp {item.price.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="cart-row-qty">
                    <button
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <span className="cart-row-total">
                    Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                  </span>
                  <button
                    className="cart-row-remove"
                    aria-label={`Remove ${item.name} from cart`}
                    onClick={() => removeItem(item.id)}
                  >
                    <i className="ri-delete-bin-line" />
                  </button>
                </li>
              ))}
            </ul>

            <aside className="cart-summary">
              <h3>Summary</h3>
              <div className="cart-summary-row">
                <span>Subtotal</span>
                <span>Rp {subtotal.toLocaleString('id-ID')}</span>
              </div>
              <p className="cart-summary-note">Shipping and vouchers are applied at checkout.</p>
              <button className="btn btn-primary" onClick={() => navigate('/checkout')}>
                Proceed to checkout
              </button>
            </aside>
          </div>
        )}
      </div>
    </section>
  )
}
