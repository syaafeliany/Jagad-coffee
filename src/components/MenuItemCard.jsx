import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

function Stars({ rating }) {
  const full = Math.floor(rating)
  const half = rating % 1 !== 0
  return (
    <div className="stars" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: full }).map((_, i) => (
        <i key={i} className="ri-star-fill" />
      ))}
      {half && <i className="ri-star-half-fill" />}
    </div>
  )
}

export default function MenuItemCard({ product }) {
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()

  return (
    <article className="menu-card">
      <div className="menu-card-img">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <Stars rating={product.rating} />
      <h3>{product.name}</h3>
      <p className="menu-card-desc">{product.description}</p>
      <span className="menu-card-price">Rp {product.price.toLocaleString('id-ID')}</span>

      <form
        className="menu-card-form"
        onSubmit={(e) => {
          e.preventDefault()
          addItem(product, quantity)
        }}
      >
        <label className="visually-hidden" htmlFor={`qty-${product.id}`}>
          Quantity
        </label>
        <input
          id={`qty-${product.id}`}
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
        />
        <button type="submit" className="btn btn-primary btn-sm">
          Add to cart
        </button>
      </form>
    </article>
  )
}
