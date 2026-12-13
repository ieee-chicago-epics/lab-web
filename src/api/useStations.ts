import { useEffect, useState } from 'react'
import type { Station } from '../types/api'
import { getStations } from './client'

const REFRESH_MS = 5000

/** Station list from the backend, refreshed every few seconds. */
export function useStations() {
  const [stations, setStations] = useState<Station[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    async function refresh() {
      try {
        const list = await getStations()
        if (active) {
          setStations(list)
          setError(null)
        }
      } catch (e) {
        if (active) setError((e as Error).message)
      }
    }
    refresh()
    const id = setInterval(refresh, REFRESH_MS)
    return () => {
      active = false
      clearInterval(id)
    }
  }, [])

  return { stations, error }
}
