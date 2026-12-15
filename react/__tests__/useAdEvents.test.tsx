import { act, renderHook } from '@vtex/test-tools/react'

import { useAdsEvents } from '../hooks/useAdEvents'
import {
  loggedInSession,
  sendBeacon,
  setSession,
  setSessionCookie,
} from '../jest/helpers'

const EVENT_URL = 'https://events.newtail-media.newtail.com.br/v1/beacon/view/1'

const elapse = (ms: number) => {
  act(() => {
    jest.advanceTimersByTime(ms)
  })
}

beforeEach(() => {
  jest.useFakeTimers()
})

afterEach(() => {
  jest.useRealTimers()
})

describe('useAdsEvents fireEvent', () => {
  it('sends the event right away when the session id exists', () => {
    setSessionCookie('mac-id')
    const { result } = renderHook(() => useAdsEvents())

    result.current.fireEvent({ url: EVENT_URL })

    expect(sendBeacon).toHaveBeenCalledTimes(1)
    expect(sendBeacon.mock.calls[0][0]).toBe(EVENT_URL)
    expect(sendBeacon.mock.calls[0][1].toString()).toBe('session_id=mac-id')
  })

  it('sends the event once the session cookie is created after the event fired', () => {
    const { result } = renderHook(() => useAdsEvents())

    result.current.fireEvent({ url: EVENT_URL })
    elapse(1000)
    expect(sendBeacon).not.toHaveBeenCalled()

    setSessionCookie('late-mac-id')
    elapse(1000)

    expect(sendBeacon).toHaveBeenCalledTimes(1)
    expect(sendBeacon.mock.calls[0][1].toString()).toBe(
      'session_id=late-mac-id'
    )
  })

  it('sends the user id of a shopper who logs in while the event waits', () => {
    const { result, rerender } = renderHook(() => useAdsEvents())

    result.current.fireEvent({ url: EVENT_URL })
    elapse(1000)

    setSession(loggedInSession('profile-1'))
    rerender()
    setSessionCookie('mac-id')
    elapse(1000)

    expect(sendBeacon).toHaveBeenCalledTimes(1)
    expect(sendBeacon.mock.calls[0][1].toString()).toBe(
      'session_id=mac-id&user_id=profile-1'
    )
  })

  it('still sends the event after the component unmounts', () => {
    const { result, unmount } = renderHook(() => useAdsEvents())

    result.current.fireEvent({ url: EVENT_URL })
    unmount()
    setSessionCookie('mac-id')
    elapse(1000)

    expect(sendBeacon).toHaveBeenCalledTimes(1)
  })

  it('gives up after 5 attempts without a session id', () => {
    const { result } = renderHook(() => useAdsEvents())

    result.current.fireEvent({ url: EVENT_URL })
    elapse(5000)

    setSessionCookie('too-late')
    elapse(5000)

    expect(sendBeacon).not.toHaveBeenCalled()
  })
})
