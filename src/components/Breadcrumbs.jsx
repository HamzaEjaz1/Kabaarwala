import { Link } from 'react-router-dom'

/** @param {{ items: { name: string, path: string }[] }} props */
export default function Breadcrumbs({ items }) {
  if (!items?.length) return null
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-kabaar-700/80">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {i > 0 ? <span className="text-kabaar-400">/</span> : null}
              {last ? (
                <span className="text-kabaar-900 font-medium" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link to={item.path} className="hover:text-kabaar-800 underline-offset-2 hover:underline">
                  {item.name}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}