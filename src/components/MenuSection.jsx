import { useEffect, useState } from 'react'
import { fetchProducts } from '../services/api.js'
import MenuItemCard from './MenuItemCard.jsx'
import './menu.css'

export default function MenuSection() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    fetchProducts().then((data) => {
      if (active) {
        setProducts(data)
        setLoading(false)
      }
    })
    return () => {
      active = false
    }
  }, [])

  return (
    <section id="menu" className="section menu-section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Coffee menu</span>
          <h2>Discover the art of coffee, one cup at a time</h2>
        </div>

        {loading ? (
          <p className="menu-loading">Brewing the menu…</p>
        ) : (
          <div className="menu-grid">
            {products.map((product) => (
              <MenuItemCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
