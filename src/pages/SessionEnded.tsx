import type { EndReason } from '../types/api'
import styles from './SessionEnded.module.css'

type Props = {
  trackName: string
  reason: EndReason
  code: string
  onBack: () => void
}

function downloadCode(code: string) {
  const url = URL.createObjectURL(new Blob([code], { type: 'text/x-python' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'my_program.py'
  link.click()
  URL.revokeObjectURL(url)
}

/** Shown when a session ends, whether the student left or the time ran out. */
export default function SessionEnded({ trackName, reason, code, onBack }: Props) {
  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.heading}>Session ended</h1>
        <p className={styles.text}>
          {reason === 'time_up'
            ? `Your time with the ${trackName} is up.`
            : `You left your session with the ${trackName}.`}{' '}
          The robot is being reset for the next student.
        </p>
        <p className={styles.text}>Your code isn't saved here, so download it if you want to keep it.</p>
        <div className={styles.actions}>
          <button type="button" className={styles.secondary} onClick={() => downloadCode(code)}>
            Download code
          </button>
          <button type="button" className={styles.primary} onClick={onBack}>
            Choose a robot
          </button>
        </div>
      </div>
    </main>
  )
}
