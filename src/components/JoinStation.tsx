import type { Station } from '../types/api'
import { STATION_STATUS_LABELS } from '../types/station'
import styles from './JoinStation.module.css'

type Props = {
  stations: Station[] | null
  stationsError: string | null
  joiningId: string | null // station being joined right now
  joinError: string | null
  onJoin: (stationId: string) => void
}

export default function JoinStation({ stations, stationsError, joiningId, joinError, onJoin }: Props) {
  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.heading}>Remote Robotics Lab</h1>
        <p className={styles.intro}>Choose a robot to start writing code for it.</p>

        {stationsError && <p className={styles.error}>{stationsError}</p>}
        {!stations && !stationsError && <p className={styles.muted}>Loading robots…</p>}
        {stations && stations.length === 0 && <p className={styles.muted}>No robots are set up yet.</p>}
        {stations && stations.length > 0 && (
          <ul className={styles.list}>
            {stations.map((s) => (
              <li key={s.id} className={styles.row}>
                <div>
                  <div className={styles.name}>{s.track_name}</div>
                  <div className={styles.muted}>{s.level}</div>
                </div>
                <div className={styles.actions}>
                  <span className={`${styles.status} ${styles[s.status] ?? ''}`}>
                    {STATION_STATUS_LABELS[s.status] ?? s.status}
                  </span>
                  <button
                    className={styles.join}
                    onClick={() => onJoin(s.id)}
                    disabled={joiningId !== null || s.status !== 'available'}
                  >
                    {joiningId === s.id ? 'Joining…' : 'Join'}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {joinError && <p className={styles.error}>{joinError}</p>}
      </div>
    </main>
  )
}
