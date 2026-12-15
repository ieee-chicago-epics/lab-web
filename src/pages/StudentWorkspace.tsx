import { useEffect, useRef, useState } from 'react'
import { endSession } from '../api/client'
import { useRun } from '../api/useRun'
import CodeEditor from '../components/CodeEditor'
import OutputPanel from '../components/OutputPanel'
import RunControls from '../components/RunControls'
import SessionBar from '../components/SessionBar'
import { STARTER_CODE } from '../components/starterCode'
import VideoPanel from '../components/VideoPanel'
import type { EndReason, LabSession } from '../types/api'
import styles from './StudentPage.module.css'

type Props = {
  session: LabSession
  onEnded: (code: string, reason: EndReason) => void
}

/** The page a student works in once they have joined a session. */
export default function StudentWorkspace({ session, onEnded }: Props) {
  // The editor's current code, read by the Run button.
  const [code, setCode] = useState(STARTER_CODE)
  const { running, lines, codeErrors, message, run, stop } = useRun(session.session_id)
  const [ending, setEnding] = useState(false)
  const [endError, setEndError] = useState<string | null>(null)
  // The latest code, for the ended screen's download, without restarting the timer below.
  const codeRef = useRef(code)
  useEffect(() => {
    codeRef.current = code
  }, [code])

  // When the time runs out the backend ends the session on its own; show the ended screen.
  useEffect(() => {
    const msLeft = new Date(session.ends_at).getTime() - Date.now()
    const id = setTimeout(() => onEnded(codeRef.current, 'time_up'), Math.max(0, msLeft))
    return () => clearTimeout(id)
  }, [session.ends_at, onEnded])

  async function leave() {
    if (!window.confirm('End your session? The robot will be reset for the next student.')) return
    setEnding(true)
    setEndError(null)
    try {
      await endSession(session.session_id)
      onEnded(code, 'left')
    } catch (e) {
      setEndError((e as Error).message)
      setEnding(false)
    }
  }

  return (
    <div className={styles.page}>
      <SessionBar
        stationName={session.track_name}
        endsAt={new Date(session.ends_at)}
        ending={ending}
        endError={endError}
        onEnd={leave}
      />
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
