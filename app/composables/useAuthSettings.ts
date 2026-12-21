// composables/useAuthSettings.ts
export const useAuthSettings = () => {
  const { data: settings, pending } = useFetch('/api/settings-status', {
    key: 'admin-env-check',
    cache: 'no-cache',
  })

  const isFacebookLoginEnabled = computed(() => {
    return (
      settings.value?.hasFacebookClientId && settings.value?.hasFacebookClientSecret
    )
  })

  const isGoogleLoginEnabled = computed(() => {
    return (
      settings.value?.hasGoogleClientId && settings.value?.hasGoogleClientSecret
    )
  })

  const isLineLoginEnabled = computed(() => {
    return (
      settings.value?.hasLineClientId && settings.value?.hasLineClientSecret
    )
  })

  const isPasswordResetEnabled = computed(() => {
    return settings.value?.hasEmailFrom && settings.value?.hasResendApiKey
  })

  // OAuth providers configuration

  const allProviders = [
    {
      label: 'LINE',
      icon: 'i-simple-icons-line',
      class: 'bg-[#06C755] text-white hover:bg-[#05B34C] border-transparent',
      onClick: () => {
        window.location.href = '/auth/line'
      },
      enabled: isLineLoginEnabled,
    },
    {
      label: 'Google',
      icon: 'i-simple-icons-google',
      class: 'bg-[#DB4437] text-white hover:bg-[#C53929] border-transparent',
      onClick: () => {
        window.location.href = '/auth/google'
      },
      enabled: isGoogleLoginEnabled,
    },
    {
      label: 'Facebook',
      icon: 'i-simple-icons-facebook',
      class: 'bg-[#1877F2] text-white hover:bg-[#166FE5] border-transparent',
      onClick: () => {
        window.location.href = '/auth/facebook'
      },
      enabled: isFacebookLoginEnabled,
    },
  ]

  const providers = computed(() =>
    allProviders.filter(p => p.enabled.value),
  )

  return {
    settings,
    pending,
    isFacebookLoginEnabled,
    isGoogleLoginEnabled,
    isLineLoginEnabled,
    isPasswordResetEnabled,
    providers,
  }
}
