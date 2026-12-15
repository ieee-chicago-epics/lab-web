import { useState } from 'react'
import { createSession } from '../api/client'
import { loadSession, saveSession } from '../api/savedSession'
import CodeEditor from '../components/CodeEditor'
import { STARTER_CODE } from '../components/starterCode'
import JoinTrack from '../components/JoinTrack'
import OutputPanel from '../components/OutputPanel'
import SessionBar from '../components/SessionBar'
import VideoPanel from '../components/VideoPanel'
import type { LabSession } from '../types/api'
import styles from './StudentPage.module.css'

export default function StudentPage() {
  const [session, setSession] = useState<LabSession | null>(loadSession)
  const [joiningId, setJoiningId] = useState<string | null>(null)
  const [joinError, setJoinError] = useState<string | null>(null)
  // The editor's current code. The Run button (#4) will read this.
  const [code, setCode] = useState(STARTER_CODE)

  async function join(trackId: string) {
    setJoiningId(trackId)
    setJoinError(null)
    try {
      const newSession = await createSession(trackId)
      saveSession(newSession)
      setSession(newSession)
    } catch (e) {
      setJoinError((e as Error).message)
    } finally {
      setJoiningId(null)
    }
  }

  if (!session) {
    return (
      <JoinTrack
        joiningId={joiningId}
        joinError={joinError}
        onJoin={join}
      />
    )
  }

  return (
    <div className={styles.page}>
      <SessionBar stationName={session.track_name} endsAt={new Date(session.ends_at)} />
      <main className={styles.main}>
        <div className={styles.editor}>
          <CodeEditor code={code} onChange={setCode} />
        </div>
        <div className={styles.video}>
          <VideoPanel />
        </div>
        <div className={styles.output}>
          <OutputPanel />
        </div>
      </main>
    </div>
  )
}
