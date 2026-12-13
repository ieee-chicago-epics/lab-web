import styles from './Panel.module.css'

export default function VideoPanel() {
  return (
    <section className={styles.panel} aria-label="Live video">
      <h2 className={styles.title}>Live video</h2>
      <div className={styles.placeholder}>Camera feed</div>
    </section>
  )
}
