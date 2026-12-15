import { SESSION_ID_COOKIE } from '../hooks/useSessionData'

let session: unknown

/** The session `vtex.session-client` returns, reset before each test. */
export const getSession = () => session

export const setSession = (value: unknown) => {
  session = value
}

export const loggedInSession = (profileId: string) => ({
  namespaces: { profile: { id: { value: profileId } } },
})

export const setSessionCookie = (value: string) => {
  document.cookie = `${SESSION_ID_COOKIE}=${value}; path=/`
}

export const clearSessionCookie = () => {
  document.cookie = `${SESSION_ID_COOKIE}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
}

/** Stands in for `navigator.sendBeacon`, which jsdom lacks; reset before each test. */
export const sendBeacon = jest.fn()
