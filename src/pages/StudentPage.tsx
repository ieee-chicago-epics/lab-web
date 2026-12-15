import { useCallback, useState } from 'react'
import { createSession } from '../api/client'
import { clearSession, loadSession, saveSession } from '../api/savedSession'
import JoinTrack from '../components/JoinTrack'
import type { EndReason, LabSession } from '../types/api'
import SessionEnded from './SessionEnded'
import StudentWorkspace from './StudentWorkspace'

type Ended = { trackName: string; reason: EndReason; code: string }

export default function StudentPage() {
  const [session, setSession] = useState<LabSession | null>(loadSession)
  const [ended, setEnded] = useState<Ended | null>(null)
  const [joiningId, setJoiningId] = useState<string | null>(null)
  const [joinError, setJoinError] = useState<string | null>(null)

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

  const handleEnded = useCallback(
    (code: string, reason: EndReason) => {
      if (!session) return
      clearSession()
      setEnded({ trackName: session.track_name, reason, code })
      setSession(null)
    },
    [session],
  )

  if (ended) {
    return <SessionEnded {...ended} onBack={() => setEnded(null)} />
  }

  if (!session) {
    return <JoinTrack joiningId={joiningId} joinError={joinError} onJoin={join} />
  }

  return <StudentWorkspace session={session} onEnded={handleEnded} />
}
