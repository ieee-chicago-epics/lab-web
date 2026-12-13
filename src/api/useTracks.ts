import { useEffect, useState } from 'react'
import type { Track } from '../types/api'
import { getTracks } from './client'

const REFRESH_MS = 5000

/** Tracks and their availability from the backend, refreshed every few seconds. */
export function useTracks() {
  const [tracks, setTracks] = useState<Track[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    async function refresh() {
      try {
        const list = await getTracks()
        if (active) {
          setTracks(list)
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

  return { tracks, error }
}
