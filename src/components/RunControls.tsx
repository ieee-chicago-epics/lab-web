import styles from './RunControls.module.css'

type Props = {
  running: boolean
  onRun: () => void
  onStop: () => void
}

export default function RunControls({ running, onRun, onStop }: Props) {
  return (
    <div className={styles.controls}>
      <button type="button" className={styles.run} onClick={onRun} disabled={running}>
        Run
      </button>
      <button type="button" className={styles.stop} onClick={onStop} disabled={!running}>
        Stop
      </button>
    </div>
  )
}
