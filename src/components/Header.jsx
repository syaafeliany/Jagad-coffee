import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import './header.css'

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Events', href: '#events' },
  { label: 'Redeem', href: '#redeem' },
  { label: 'Feedback', href: '#feedback' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { itemCount } = useCart()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function handleNavClick(href) {
    setMenuOpen(false)
    if (window.location.pathname !== '/') {
      navigate('/')
      // let the route change first, then scroll
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className={scrolled ? 'site-header scrolled' : 'site-header'}>
      <div className="site-header-inner">
        <Link to="/" className="logo" aria-label="JagaD's Coffee home">
          <img src="/img/logo.png" alt="JagaD's Coffee" />
        </Link>

        <nav className={menuOpen ? 'navlist open' : 'navlist'} aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <button key={link.href} className="nav-link" onClick={() => handleNavClick(link.href)}>
              {link.label}
            </button>
          ))}
        </nav>

        <div className="right-content">
          <Link to="/cart" className="cart-icon" aria-label={`Cart, ${itemCount} items`}>
            <i className="ri-shopping-cart-2-line" aria-hidden="true" />
            {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </Link>

          {user ? (
            <>
              <span className="nav-btn nav-btn-static">
                <i className="ri-user-line" aria-hidden="true" /> {user.name}
              </span>
              <button className="nav-btn" onClick={logout}>
                <i className="ri-logout-box-line" aria-hidden="true" /> Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="nav-btn">
              <i className="ri-login-box-line" aria-hidden="true" /> Sign In
            </Link>
          )}

          <button
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <i className={menuOpen ? 'ri-close-line' : 'ri-menu-line'} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  )
}
