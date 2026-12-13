import styles from './Panel.module.css'

export default function CodeEditor() {
  return (
    <section className={styles.panel} aria-label="Code editor">
      <h2 className={styles.title}>Code editor</h2>
      <div className={styles.placeholder}>Editor goes here (#3)</div>
    </section>
  )
}
