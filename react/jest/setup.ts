import { clearSessionCookie, sendBeacon, setSession } from './helpers'

// axios 1.x exposes its CommonJS builds only through the package `exports`
// field, which jest 25 (pinned by @vtex/test-tools) cannot resolve, so it
// would load the ESM entry and fail to parse it. Load the real axios from its
// CommonJS browser build (XHR adapter) instead.
jest.mock('axios', () => jest.requireActual('axios/dist/browser/axios.cjs'))

// VTEX IO runtime modules exist only inside the IO runtime.
jest.mock(
  'vtex.session-client',
  () => ({
    useRenderSession: () => ({
      session: jest.requireActual('./helpers').getSession(),
    }),
  }),
  { virtual: true }
)

jest.mock(
  'vtex.render-runtime',
  () => ({
    canUseDOM: true,
    useRuntime: () => ({ query: {}, route: {} }),
  }),
  { virtual: true }
)

beforeEach(() => {
  setSession(undefined)
  clearSessionCookie()
  sendBeacon.mockReset()
  Object.defineProperty(navigator, 'sendBeacon', {
    configurable: true,
    value: sendBeacon,
  })
})
