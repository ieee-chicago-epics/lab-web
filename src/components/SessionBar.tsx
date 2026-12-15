import { useEffect, useState } from 'react'
import { STATION_STATUS_LABELS, type StationStatus } from '../types/station'
import styles from './SessionBar.module.css'

type Props = {
  stationName: string
  status?: StationStatus // live robot status; arrives with the WebSocket stream later
  endsAt: Date
  ending: boolean // true while the End session request is in flight
  endError: string | null
  onEnd: () => void
}

function formatRemaining(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

export default function SessionBar({ stationName, status, endsAt, ending, endError, onEnd }: Props) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <header className={styles.bar}>
      <span className={styles.station}>{stationName}</span>
      {status && (
        <span className={`${styles.status} ${styles[status]}`}>{STATION_STATUS_LABELS[status]}</span>
      )}
      {endError && <span className={styles.error}>{endError}</span>}
      <span className={styles.timer} aria-label="Time remaining">
        {formatRemaining(endsAt.getTime() - now)}
      </span>
      <button type="button" className={styles.end} onClick={onEnd} disabled={ending}>
        {ending ? 'Ending…' : 'End session'}
      </button>
    </header>
  )
}
