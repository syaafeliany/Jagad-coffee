import { useCart } from '../context/CartContext.jsx'
import './toast.css'

export default function ToastHost() {
  const { toast } = useCart()
  return (
    <div className={toast ? 'toast show' : 'toast'} role="status" aria-live="polite">
      <i className="ri-checkbox-circle-fill" aria-hidden="true" /> {toast}
    </div>
  )
}
