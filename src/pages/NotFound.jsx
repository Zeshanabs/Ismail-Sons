import { Link } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import { useSeo } from '../lib/seo'

export default function NotFound() {
  useSeo({ title: 'Page not found' })
  return (
    <div className="container-x flex flex-col items-center py-24 text-center">
      <SearchX className="h-14 w-14 text-brand-500" />
      <h1 className="mt-4 font-heading text-4xl font-semibold">Page not found</h1>
      <p className="mt-2 text-ink-500">The page you are looking for doesn't exist or has been removed.</p>
      <div className="mt-6 flex gap-3">
        <Link to="/" className="btn btn-navy">Go home</Link>
        <Link to="/contact" className="btn btn-outline">Contact us</Link>
      </div>
    </div>
  )
}
