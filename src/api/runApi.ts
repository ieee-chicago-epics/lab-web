import type { RunApi } from '../types/api'
import { realRunApi } from './client'
import { mockRunApi } from './mockApi'

// The mock is on by default. To use the real backend, start the dev server with:
//   VITE_USE_MOCK=false npm run dev
const useMock = import.meta.env.VITE_USE_MOCK !== 'false'

export const runApi: RunApi = useMock ? mockRunApi : realRunApi
