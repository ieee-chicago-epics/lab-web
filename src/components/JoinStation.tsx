import type { Station } from '../types/api'
import { STATION_STATUS_LABELS } from '../types/station'
import styles from './JoinStation.module.css'

type Props = {
  stations: Station[] | null
  stationsError: string | null
  joining: boolean
  joinError: string | null
  onJoin: () => void
}

export default function JoinStation({ stations, stationsError, joining, joinError, onJoin }: Props) {
  const anyAvailable = stations?.some((s) => s.status === 'available') ?? false

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.heading}>Remote Robotics Lab</h1>
        <p className={styles.intro}>Join a station to start writing code for a real robot.</p>

        <h2 className={styles.subheading}>Stations</h2>
        {stationsError && <p className={styles.error}>{stationsError}</p>}
        {!stations && !stationsError && <p className={styles.muted}>Loading stations…</p>}
        {stations && stations.length === 0 && <p className={styles.muted}>No stations are set up yet.</p>}
        {stations && stations.length > 0 && (
          <ul className={styles.list}>
            {stations.map((s) => (
              <li key={s.id} className={styles.row}>
                <span>
                  <strong>{s.id}</strong> <span className={styles.muted}>({s.robot_type})</span>
                </span>
                <span className={`${styles.status} ${styles[s.status] ?? ''}`}>
                  {STATION_STATUS_LABELS[s.status] ?? s.status}
                </span>
              </li>
            ))}
          </ul>
        )}

        <button className={styles.join} onClick={onJoin} disabled={joining || !anyAvailable}>
          {joining ? 'Joining…' : 'Join a station'}
        </button>
        {!anyAvailable && stations && stations.length > 0 && (
          <p className={styles.muted}>No station is free right now. This list updates automatically.</p>
        )}
        {joinError && <p className={styles.error}>{joinError}</p>}
      </div>
    </main>
  )
}
