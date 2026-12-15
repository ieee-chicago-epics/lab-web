import { useState } from 'react'
import { createSession } from '../api/client'
import { loadSession, saveSession } from '../api/savedSession'
import JoinTrack from '../components/JoinTrack'
import type { LabSession } from '../types/api'
import StudentWorkspace from './StudentWorkspace'

export default function StudentPage() {
  const [session, setSession] = useState<LabSession | null>(loadSession)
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

  if (!session) {
    return (
      <JoinTrack
        joiningId={joiningId}
        joinError={joinError}
        onJoin={join}
      />
    )
  }

  return <StudentWorkspace session={session} />
}
