import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="text-center py-24">
      <h1 className="text-3xl font-bold mb-2">404</h1>
      <p className="text-slate-600 mb-6">Page not found.</p>
      <Link to="/" className="px-4 py-2 rounded-lg bg-slate-900 text-white">Go home</Link>
    </div>
  )
}
