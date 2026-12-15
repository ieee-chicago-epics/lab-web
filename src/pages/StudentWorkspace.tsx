import { useState } from 'react'
import { useRun } from '../api/useRun'
import CodeEditor from '../components/CodeEditor'
import OutputPanel from '../components/OutputPanel'
import RunControls from '../components/RunControls'
import SessionBar from '../components/SessionBar'
import { STARTER_CODE } from '../components/starterCode'
import VideoPanel from '../components/VideoPanel'
import type { LabSession } from '../types/api'
import styles from './StudentPage.module.css'

/** The page a student works in once they have joined a session. */
export default function StudentWorkspace({ session }: { session: LabSession }) {
  // The editor's current code, read by the Run button.
  const [code, setCode] = useState(STARTER_CODE)
  const { running, lines, codeErrors, message, run, stop } = useRun(session.session_id)

  return (
    <div className={styles.page}>
      <SessionBar stationName={session.track_name} endsAt={new Date(session.ends_at)} />
      <main className={styles.main}>
        <div className={styles.editor}>
          <CodeEditor
            code={code}
            onChange={setCode}
            actions={<RunControls running={running} onRun={() => run(code)} onStop={stop} />}
          />
        </div>
        <div className={styles.video}>
          <VideoPanel />
        </div>
        <div className={styles.output}>
          <OutputPanel lines={lines} codeErrors={codeErrors} message={message} />
        </div>
      </main>
    </div>
  )
}
