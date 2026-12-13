import { useEffect, useState } from 'react'
import styles from './SessionBar.module.css'

export type StationStatus =
  | 'available'
  | 'running'
  | 'resetting'
  | 'needs_attention'
  | 'offline'

const STATUS_LABELS: Record<StationStatus, string> = {
  available: 'Available',
  running: 'Running',
  resetting: 'Resetting',
  needs_attention: 'Needs attention',
  offline: 'Offline',
}

type Props = {
  stationName: string
  status: StationStatus
  endsAt: Date
}

function formatRemaining(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

export default function SessionBar({ stationName, status, endsAt }: Props) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <header className={styles.bar}>
      <span className={styles.station}>Station: {stationName}</span>
      <span className={`${styles.status} ${styles[status]}`}>{STATUS_LABELS[status]}</span>
      <span className={styles.timer} aria-label="Time remaining">
        {formatRemaining(endsAt.getTime() - now)}
      </span>
    </header>
  )
}
