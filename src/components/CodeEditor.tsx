import Editor from '@monaco-editor/react'
import styles from './Panel.module.css'

type Props = {
  code: string
  onChange: (code: string) => void
}

export default function CodeEditor({ code, onChange }: Props) {
  return (
    <section className={styles.panel} aria-label="Code editor">
      <h2 className={styles.title}>Code editor</h2>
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
