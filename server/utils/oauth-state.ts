import { randomBytes, timingSafeEqual } from 'node:crypto'
import { deleteCookie, getCookie, getQuery, getRequestURL, sendRedirect, setCookie } from 'h3'
import type { EventHandler } from 'h3'

type OAuthProvider = 'facebook' | 'line'

export function withOAuthState(provider: OAuthProvider, handler: EventHandler) {
  return defineEventHandler(async (event) => {
    const query = getQuery(event)
    const state = typeof query.state === 'string' ? query.state : undefined
    const isCallback = typeof query.code === 'string' || typeof query.error === 'string'
    const cookieName = `${provider}_oauth_state`
    const cookiePath = `/auth/${provider}`
    const savedState = getCookie(event, cookieName)

    if (!savedState) {
      if (isCallback || state) {
        return sendRedirect(event, `/login?auth_error=${provider}_state`)
      }

      const newState = randomBytes(32).toString('hex')
      setCookie(event, cookieName, newState, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: cookiePath,
        maxAge: 600,
      })

      const requestUrl = getRequestURL(event)
      requestUrl.searchParams.set('state', newState)
      return sendRedirect(event, `${requestUrl.pathname}${requestUrl.search}`)
    }

    const receivedState = Buffer.from(state || '')
    const expectedState = Buffer.from(savedState)
    if (receivedState.length !== expectedState.length || !timingSafeEqual(receivedState, expectedState)) {
      deleteCookie(event, cookieName, { path: cookiePath })
      return sendRedirect(event, `/login?auth_error=${provider}_state`)
    }

    if (isCallback) {
      deleteCookie(event, cookieName, { path: cookiePath })
    }

    return handler(event)
  })
}
