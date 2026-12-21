import { sendRedirect } from 'h3'
import { withOAuthState } from '../../utils/oauth-state'

const lineOAuthHandler = defineOAuthLineEventHandler({
  async onSuccess(event, { tokens }) {
    try {
      const lineUser = await $fetch<{
        sub: string
        name?: string
        picture?: string
        email?: string
      }>('https://api.line.me/oauth2/v2.1/userinfo', {
        headers: {
          Authorization: `Bearer ${tokens.access_token}`,
        },
      })

      return handleOAuthSuccess(event, {
        email: lineUser.email,
        name: lineUser.name,
        avatar: lineUser.picture,
        providerId: lineUser.sub,
        provider: 'line',
      })
    }
    catch (error) {
      console.error('LINE OAuth user info error:', error)
      return sendRedirect(event, '/login?auth_error=line')
    }
  },
  onError(event, error) {
    console.error('LINE OAuth error:', error)
    return sendRedirect(event, '/login?auth_error=line')
  },
})

export default withOAuthState('line', lineOAuthHandler)
