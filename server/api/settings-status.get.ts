// server/api/settings-status.get.ts

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)

  const DEFAULT_ADMIN_EMAIL = 'admin@example.com'
  const DEFAULT_ADMIN_PASSWORD = '$1Password'

  return {
    // Session Password Checks
    hasSessionPassword: !!config.sessionPassword,
    isSessionPasswordValid: config.sessionPassword.length >= 32,

    // Admin Security Checks
    // Returns TRUE if the user has changed the value from the default
    isAdminEmailChanged: config.adminEmail !== DEFAULT_ADMIN_EMAIL,
    isAdminPasswordChanged: config.adminPassword !== DEFAULT_ADMIN_PASSWORD,

    // Facebook OAuth
    hasFacebookClientId: !!config.oauth.facebook.clientId,
    hasFacebookClientSecret: !!config.oauth.facebook.clientSecret,

    // Google OAuth
    hasGoogleClientId: !!config.oauth.google.clientId,
    hasGoogleClientSecret: !!config.oauth.google.clientSecret,

    // LINE OAuth
    hasLineClientId: !!config.oauth.line.clientId,
    hasLineClientSecret: !!config.oauth.line.clientSecret,

    // Email Config
    hasEmailFrom: !!config.emailFrom,
    hasResendApiKey: !!config.resendApiKey,

    // Analytics (Public Config)
    hasGoogleTagManagerId: !!config.public.scripts.googleTagManager.id,
    hasGoogleAnalyticsId: !!config.public.scripts.googleAnalytics.id,

    // Helper to check if everything is ready for a specific feature
    isOauthFullyConfigured: !!(
      config.oauth.facebook.clientId && config.oauth.google.clientId
    ),
    isEmailFullyConfigured: !!(config.emailFrom && config.resendApiKey),
  }
})
