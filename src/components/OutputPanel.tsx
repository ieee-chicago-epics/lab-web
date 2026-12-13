import styles from './Panel.module.css'

export default function OutputPanel() {
  return (
    <section className={styles.panel} aria-label="Output">
      <h2 className={styles.title}>Output</h2>
      <pre className={styles.output}>Program output will appear here.</pre>
    </section>
  )
}
