import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

export default function NotFoundPage() {
  return (
    <>
      <Seo
        meta={{
          title: 'Page not found | Kabaar Wala',
          description: 'This page does not exist. Browse Islamabad scrap pickup areas or return home.',
          path: '/404',
          robots: 'noindex, follow',
        }}
      />
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-kabaar-50 px-4 pt-24 text-center">
        <h1 className="font-display text-3xl font-bold text-kabaar-950">Page not found</h1>
        <p className="mt-3 max-w-md text-kabaar-800/75">Try our sector pages for scrap pickup in Islamabad.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="rounded-full bg-kabaar-700 px-6 py-3 text-sm font-semibold text-white">
            Home
          </Link>
          <Link to="/areas" className="border-kabaar-300 rounded-full border bg-white px-6 py-3 text-sm font-semibold text-kabaar-800">
            All areas
          </Link>
        </div>
      </main>
    </>
  )
}