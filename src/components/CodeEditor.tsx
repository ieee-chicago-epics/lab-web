import Editor from '@monaco-editor/react'
import type { ReactNode } from 'react'
import styles from './Panel.module.css'

type Props = {
  code: string
  onChange: (code: string) => void
  actions?: ReactNode // e.g. the Run and Stop buttons
}

export default function CodeEditor({ code, onChange, actions }: Props) {
  return (
    <section className={styles.panel} aria-label="Code editor">
      <div className={styles.header}>
        <h2 className={styles.title}>Code editor</h2>
        {actions}
      </div>
      <div className={styles.editorBody}>
        <Editor
          language="python"
          value={code}
          onChange={(value) => onChange(value ?? '')}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            scrollBeyondLastLine: false,
            automaticLayout: true,
          }}
        />
      </div>
    </section>
  )
}
