// Mock "API" layer.
//
// Everything here returns a Promise, mirroring how a real fetch() call to a
// RESTful backend would behave (GET /api/products, POST /api/orders, etc).
// Swapping this for a real backend later only means changing what happens
// inside these functions — every component that calls them stays the same.

import { products } from '../data/products'

const LATENCY = 250

function delay(value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), LATENCY))
}

// GET /api/products
export function fetchProducts() {
  return delay(products)
}

// POST /api/orders
export function placeOrder(order) {
  const orders = JSON.parse(localStorage.getItem('jagad_orders') || '[]')
  const newOrder = {
    id: `JC-${Date.now().toString().slice(-8)}`,
    createdAt: new Date().toISOString(),
    ...order,
  }
  orders.push(newOrder)
  localStorage.setItem('jagad_orders', JSON.stringify(orders))
  return delay(newOrder)
}

// POST /api/vouchers/redeem
export function redeemVoucher(code) {
  const known = {
    JAGAD10: 10,
    WELCOME15: 15,
    GAYO20: 20,
  }
  const normalized = code.trim().toUpperCase()
  const discountPercent = known[normalized]
  if (!discountPercent) {
    return delay({ ok: false, message: 'Voucher code not recognized.' })
  }
  return delay({ ok: true, discountPercent, code: normalized })
}
