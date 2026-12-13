import { useTracks } from '../api/useTracks'
import styles from './JoinTrack.module.css'

type Props = {
  joiningId: string | null // track being joined right now
  joinError: string | null
  onJoin: (trackId: string) => void
}

export default function JoinTrack({ joiningId, joinError, onJoin }: Props) {
  const { tracks, error: tracksError } = useTracks()

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.heading}>Remote Robotics Lab</h1>
        <p className={styles.intro}>Choose a robot to start writing code for it.</p>

        {tracksError && <p className={styles.error}>{tracksError}</p>}
        {!tracks && !tracksError && <p className={styles.muted}>Loading robots…</p>}
        {tracks && (
          <ul className={styles.list}>
            {tracks.map((t) => (
              <li key={t.id} className={styles.row}>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.muted}>{t.level}</div>
                </div>
                <div className={styles.actions}>
                  <span className={`${styles.status} ${t.available ? styles.available : styles.unavailable}`}>
                    {t.available ? 'Available' : 'Not available'}
                  </span>
                  <button
                    className={styles.join}
                    onClick={() => onJoin(t.id)}
                    disabled={joiningId !== null || !t.available}
                  >
                    {joiningId === t.id ? 'Joining…' : 'Join'}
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
