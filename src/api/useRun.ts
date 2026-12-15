import { useCallback, useEffect, useRef, useState } from 'react'
import type { CodeError, RunEvent } from '../types/api'
import { runApi } from './runApi'

export type OutputLine = { stream: 'stdout' | 'stderr'; text: string }

/** Running the student's code: submit, stop, and the output that comes back. */
export function useRun(sessionId: string) {
  const [running, setRunning] = useState(false)
  const [lines, setLines] = useState<OutputLine[]>([])
  const [codeErrors, setCodeErrors] = useState<CodeError[]>([])
  const [message, setMessage] = useState<string | null>(null)
  const runIdRef = useRef<string | null>(null)

  useEffect(() => {
    return runApi.subscribeToRunEvents((event: RunEvent) => {
      if (event.run_id !== runIdRef.current) return
      if (event.type === 'output') {
        setLines((previous) => [...previous, { stream: event.stream, text: event.text }])
      } else if (event.type === 'run_ended') {
        runIdRef.current = null
        setRunning(false)
        if (event.reason === 'timeout') setMessage('The program ran out of time and was stopped.')
        else if (event.reason === 'error') setMessage('The program stopped with an error.')
      }
    })
  }, [])

  const run = useCallback(
    async (code: string) => {
      // Clear the previous run.
      setLines([])
      setCodeErrors([])
      setMessage(null)
      setRunning(true)
      try {
        const result = await runApi.submitRun(sessionId, code)
        if ('errors' in result) {
          setCodeErrors(result.errors)
          setRunning(false)
        } else {
          runIdRef.current = result.run_id
        }
      } catch (e) {
        setMessage((e as Error).message)
        setRunning(false)
      }
    },
    [sessionId],
  )

  const stop = useCallback(async () => {
    const runId = runIdRef.current
    if (!runId) return
    try {
      await runApi.stopRun(runId)
      // The stop event normally ends the run; make sure the buttons recover either way.
      runIdRef.current = null
      setRunning(false)
    } catch (e) {
      setMessage((e as Error).message)
    }
  }, [])

  return { running, lines, codeErrors, message, run, stop }
}
