import { useState } from 'react'
import CodeEditor from '../components/CodeEditor'
import OutputPanel from '../components/OutputPanel'
import SessionBar from '../components/SessionBar'
import VideoPanel from '../components/VideoPanel'
import styles from './StudentPage.module.css'

const FAKE_SESSION_MINUTES = 30

export default function StudentPage() {
  // Fake values until the backend session exists.
  const [endsAt] = useState(() => new Date(Date.now() + FAKE_SESSION_MINUTES * 60_000))

  return (
    <div className={styles.page}>
      <SessionBar stationName="arm-1" status="available" endsAt={endsAt} />
      <main className={styles.main}>
        <div className={styles.editor}>
          <CodeEditor />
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
