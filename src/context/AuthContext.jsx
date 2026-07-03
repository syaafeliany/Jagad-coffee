import { createContext, useContext, useEffect, useState } from 'react'

// NOTE: this is a client-only mock auth for demo purposes — passwords are
// kept in localStorage as-is. A real deployment would call a backend that
// hashes credentials server-side (this is exactly the piece that gets
// swapped out once a real API exists, see services/api.js).
const AuthContext = createContext(null)
const USERS_KEY = 'jagad_users'
const SESSION_KEY = 'jagad_session'

function readUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const session = localStorage.getItem(SESSION_KEY)
    if (session) setUser(JSON.parse(session))
  }, [])

  function register({ name, email, password }) {
    const users = readUsers()
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, message: 'An account with this email already exists.' }
    }
    const newUser = { id: crypto.randomUUID(), name, email, password }
    writeUsers([...users, newUser])
    return { ok: true }
  }

  function login({ email, password }) {
    const users = readUsers()
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    if (!found) {
      return { ok: false, message: 'Incorrect email or password.' }
    }
    const session = { id: found.id, name: found.name, email: found.email }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(session)
    return { ok: true }
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
