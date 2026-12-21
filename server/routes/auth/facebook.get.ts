import { sendRedirect } from 'h3'
import { withOAuthState } from '../../utils/oauth-state'

const facebookOAuthHandler = defineOAuthFacebookEventHandler({
  config: {
    scope: ['email'],
    fields: ['id', 'name', 'email', 'picture'],
  },
  async onSuccess(event, { user }) {
    const facebookUser = user as {
      id: string
      name?: string
      email?: string
      picture?: {
        data?: {
          url?: string
        }
      }
    }

    return handleOAuthSuccess(event, {
      email: facebookUser.email,
      name: facebookUser.name,
      avatar: facebookUser.picture?.data?.url,
      providerId: facebookUser.id,
      provider: 'facebook',
    })
  },
  onError(event, error) {
    console.error('Facebook OAuth error:', error)
    return sendRedirect(event, '/login?auth_error=facebook')
  },
})

export default withOAuthState('facebook', facebookOAuthHandler)
