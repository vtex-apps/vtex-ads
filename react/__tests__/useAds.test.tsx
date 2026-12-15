import { createHash, webcrypto } from 'crypto'
import { TextEncoder } from 'util'

import React from 'react'
import { renderHook } from '@vtex/test-tools/react'
import { rest } from 'msw'
import { setupServer } from 'msw/node'

import { VTEXAdsProvider, useAds } from '../hooks/useAds'
import { SESSION_ID_COOKIE } from '../hooks/useSessionData'
import { postNewtailMediaConversionURL } from '../services'

let mockSession: unknown

jest.mock(
  'vtex.session-client',
  () => ({ useRenderSession: () => ({ session: mockSession }) }),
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

jest.mock(
  'vtex.device-detector',
  () => ({ useDevice: () => ({ isMobile: false }) }),
  { virtual: true }
)

jest.mock('vtex.product-context', () => ({ useProduct: () => undefined }), {
  virtual: true,
})

const PUBLISHER_ID = 'publisher-1'
const EMAIL = 'Shopper@Example.com '
const EMAIL_HASHED = createHash('sha256')
  .update(EMAIL.trim().toLowerCase())
  .digest('hex')

const masterDataRequests: string[] = []

const server = setupServer(
  rest.all('*/api/dataentities/*', (req, res, ctx) => {
    masterDataRequests.push(req.url.toString())

    return res(ctx.status(403))
  })
)

const sendBeacon = jest.fn()

const setSessionCookie = (value: string) => {
  document.cookie = `${SESSION_ID_COOKIE}=${value}; path=/`
}

const clearSessionCookie = () => {
  document.cookie = `${SESSION_ID_COOKIE}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
}

const loggedInSession = (profileId: string) => ({
  namespaces: { profile: { id: { value: profileId } } },
})

const order = {
  visitorContactInfo: [EMAIL, 'Shopper'],
  orderGroup: 'group-1',
  ordersInOrderGroup: ['order-1-01'],
  transactionDate: '2026-12-15T12:00:00.000Z',
  transactionProducts: [
    { sku: 'sku-1', quantity: 2, price: 100, sellingPrice: 90 },
  ],
} as unknown as Order

const readBlob = (blob: Blob) =>
  new Promise<string>((resolve) => {
    const reader = new FileReader()

    reader.onload = () => resolve(reader.result as string)
    reader.readAsText(blob)
  })

const sentConversion = async () => {
  expect(sendBeacon).toHaveBeenCalledTimes(1)
  const [[url, blob]] = sendBeacon.mock.calls

  expect(url).toBe(postNewtailMediaConversionURL)

  return readBlob(blob)
}

const renderConversion = () =>
  renderHook(() => useAds(), {
    wrapper: ({ children }: { children?: React.ReactNode }) => (
      <VTEXAdsProvider adType="conversion">{children}</VTEXAdsProvider>
    ),
  })

beforeAll(() => {
  // jsdom has no Web Crypto or TextEncoder; Node provides both.
  Object.defineProperty(window, 'crypto', {
    configurable: true,
    value: webcrypto,
  })
  Object.defineProperty(window, 'TextEncoder', {
    configurable: true,
    value: TextEncoder,
  })
  server.listen({ onUnhandledRequest: 'error' })
})

afterAll(() => {
  server.close()
})

beforeEach(() => {
  sendBeacon.mockReset()
  masterDataRequests.length = 0
  clearSessionCookie()
  mockSession = undefined
  ;(window as unknown as { newtailMedia: unknown }).newtailMedia = {
    publisherId: PUBLISHER_ID,
  }
  Object.defineProperty(navigator, 'sendBeacon', {
    configurable: true,
    value: sendBeacon,
  })
})

describe('useAds', () => {
  describe('handleConversion', () => {
    it('sends the hashed email as user_id when the shopper is not logged in', async () => {
      setSessionCookie('mac-id')
      const { result } = renderConversion()

      await result.current.handleConversion(order)

      expect(JSON.parse(await sentConversion())).toEqual({
        publisher_id: PUBLISHER_ID,
        user_id: EMAIL_HASHED,
        email_hashed: EMAIL_HASHED,
        session_id: 'mac-id',
        order_id: 'order-1-01',
        items: [
          { sku: 'sku-1', quantity: 2, price: 100, promotional_price: 90 },
        ],
        created_at: '2026-12-15T12:00:00.000Z',
        channel: 'ecommerce',
      })
    })

    it('sends the session profile id as user_id when the shopper is logged in', async () => {
      setSessionCookie('mac-id')
      mockSession = loggedInSession('profile-1')
      const { result } = renderConversion()

      await result.current.handleConversion(order)

      const body = JSON.parse(await sentConversion())

      expect(body.user_id).toBe('profile-1')
      expect(body.email_hashed).toBe(EMAIL_HASHED)
    })

    it('does not request Master Data', async () => {
      setSessionCookie('mac-id')
      const { result } = renderConversion()

      await result.current.handleConversion(order)

      expect(masterDataRequests).toEqual([])
    })

    it('never puts the plaintext email in the payload', async () => {
      setSessionCookie('mac-id')
      const { result } = renderConversion()

      await result.current.handleConversion(order)

      expect((await sentConversion()).toLowerCase()).not.toContain(
        'shopper@example.com'
      )
    })

    it('does not send the conversion without a session id', async () => {
      const { result } = renderConversion()

      await result.current.handleConversion(order)

      expect(sendBeacon).not.toHaveBeenCalled()
    })
  })
})
