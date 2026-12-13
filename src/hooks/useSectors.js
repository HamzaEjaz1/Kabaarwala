import { useEffect, useMemo, useState } from 'react'

let cachedSectors = null
let inflight = null

function loadSectors() {
  if (cachedSectors) return Promise.resolve(cachedSectors)
  if (!inflight) {
    inflight = fetch('/sectors-index.json')
      .then((r) => {
        if (!r.ok) throw new Error('sectors-index load failed')
        return r.json()
      })
      .then((d) => {
        cachedSectors = d.sectors
        return cachedSectors
      })
  }
  return inflight
}

export function useSectors() {
  const [sectors, setSectors] = useState(cachedSectors)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (cachedSectors) return
    loadSectors()
      .then(setSectors)
      .catch((e) => setError(e))
  }, [])

  const bySlug = useMemo(() => {
    if (!sectors) return {}
    return Object.fromEntries(sectors.map((s) => [s.slug, s]))
  }, [sectors])

  return {
    sectors,
    bySlug,
    loading: !sectors && !error,
    error,
  }
}