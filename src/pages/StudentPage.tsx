import { useState } from 'react'
import { createSession } from '../api/client'
import { loadSession, saveSession } from '../api/savedSession'
import { useStations } from '../api/useStations'
import CodeEditor from '../components/CodeEditor'
import JoinStation from '../components/JoinStation'
import OutputPanel from '../components/OutputPanel'
import SessionBar from '../components/SessionBar'
import VideoPanel from '../components/VideoPanel'
import type { LabSession } from '../types/api'
import styles from './StudentPage.module.css'

export default function StudentPage() {
  const [session, setSession] = useState<LabSession | null>(loadSession)
  const [joining, setJoining] = useState(false)
  const [joinError, setJoinError] = useState<string | null>(null)
  const { stations, error: stationsError } = useStations()

  async function join() {
    setJoining(true)
    setJoinError(null)
    try {
      const newSession = await createSession()
      saveSession(newSession)
      setSession(newSession)
    } catch (e) {
      setJoinError((e as Error).message)
    } finally {
      setJoining(false)
    }
  }

  if (!session) {
    return (
      <JoinStation
        stations={stations}
        stationsError={stationsError}
        joining={joining}
        joinError={joinError}
        onJoin={join}
      />
    )
  }

  const station = stations?.find((s) => s.id === session.station_id)
  const status = station?.status ?? 'offline'
  const stationName = station ? `${station.track_name} (${station.id})` : session.station_id

  return (
    <div className={styles.page}>
      <SessionBar stationName={stationName} status={status} endsAt={new Date(session.ends_at)} />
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
