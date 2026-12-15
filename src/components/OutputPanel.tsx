import { useEffect, useRef } from 'react'
import type { OutputLine } from '../api/useRun'
import type { CodeError } from '../types/api'
import styles from './Panel.module.css'

type Props = {
  lines: OutputLine[]
  codeErrors: CodeError[]
  message: string | null
}

export default function OutputPanel({ lines, codeErrors, message }: Props) {
  const bodyRef = useRef<HTMLPreElement>(null)
  const empty = lines.length === 0 && codeErrors.length === 0 && !message

  // Keep the newest output in view.
  useEffect(() => {
    const body = bodyRef.current
    if (body) body.scrollTop = body.scrollHeight
  }, [lines, codeErrors, message])

  return (
    <section className={styles.panel} aria-label="Output">
      <h2 className={styles.title}>Output</h2>
      <pre className={styles.output} ref={bodyRef}>
        {empty && 'Program output will appear here.'}
        {codeErrors.map((error) => (
          <span key={`${error.line}-${error.message}`} className={styles.error}>
            {`Line ${error.line}: ${error.message}\n`}
          </span>
        ))}
        {lines.map((line, i) => (
          <span key={i} className={line.stream === 'stderr' ? styles.error : undefined}>
            {line.text}
          </span>
        ))}
        {message && <span className={styles.error}>{`${message}\n`}</span>}
      </pre>
    </section>
  )
}
