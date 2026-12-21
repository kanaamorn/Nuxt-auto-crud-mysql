<!-- app/components/AppHeaderAvatar.vue -->
<script setup lang="ts">
// ดึงข้อมูล session และฟังก์ชัน logout จาก nuxt-auth-utils
const { loggedIn, user, clear } = useUserSession()

async function logout() {
  await clear()
  await navigateTo('/')
}

const items = computed(() => [{
  label: 'Docs',
  to: '/docs/auto-crud',
}, {
  label: 'Pricing',
  to: '/pricing',
}, {
  label: 'Blog',
  to: '/blog',
}, {
  label: 'Changelog',
  to: '/changelog',
}])

// กำหนดเมนู Dropdown สำหรับผู้ใช้งานที่เข้าสู่ระบบแล้ว
const userDropdownItems = computed(() => [
  [
    {
      label: 'Profile',
      icon: 'i-lucide-user',
      to: '/admin/dashboard'
    }
  ],
  [
    {
      label: 'Logout',
      icon: 'i-lucide-log-out',
      color: 'danger' as const,
      onSelect: logout
    }
  ]
])
</script>

<template>
  <UHeader>
    <template #left>
      <NuxtLink to="/">
        <h1 class="font-bold">Nuxt Auto CRUD Template</h1>
      </NuxtLink>
    </template>

    <UNavigationMenu
      :items="items"
      variant="link"
    />

    <template #right>
      <UColorModeButton />

      <!-- กรณีที่ยังไม่ได้เข้าสู่ระบบ -->
      <template v-if="!loggedIn">
        <UButton
          icon="i-lucide-log-in"
          color="neutral"
          variant="ghost"
          to="/login"
          class="lg:hidden"
        />

        <UButton
          label="Sign in"
          color="neutral"
          variant="outline"
          to="/login"
          class="hidden lg:inline-flex"
        />

        <UButton
          label="Sign up"
          color="neutral"
          trailing-icon="i-lucide-arrow-right"
          class="hidden lg:inline-flex"
          to="/signup"
        />
      </template>

      <!-- กรณีที่เข้าสู่ระบบแล้ว: แสดง UUser พร้อม Dropdown เมนู -->
      <template v-else>
        <UDropdownMenu
          :items="userDropdownItems"
          :content="{ align: 'end' }"
        >
          <UUser
            :avatar="{ src: user?.avatar || undefined, alt: user?.name || 'User Avatar' }"
            :name="user?.name || 'User'"
            :description="user?.email || 'Authenticated User'"
            class="cursor-pointer hover:opacity-90 transition-opacity"
          />
        </UDropdownMenu>
      </template>
    </template>

    <template #body>
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        class="-mx-2.5"
      />

      <USeparator class="my-6" />

      <!-- เมนูบน Mobile/Drawer -->
      <template v-if="!loggedIn">
        <UButton
          label="Sign in"
          color="neutral"
          variant="subtle"
          to="/login"
          block
          class="mb-3"
        />
        <UButton
          label="Sign up"
          color="neutral"
          to="/signup"
          block
        />
      </template>

      <!-- แสดงข้อมูลผู้ใช้และปุ่ม Logout บน Mobile -->
      <template v-else>
        <div class="flex flex-col gap-4">
          <UUser
            :avatar="{ src: user?.avatar || undefined, alt: user?.name || 'User Avatar' }"
            :name="user?.name || 'User'"
            :description="user?.email || 'Authenticated User'"
            size="lg"
          />
          <UButton
            label="Logout"
            color="warning"
            variant="subtle"
            icon="i-lucide-log-out"
            block
            @click="logout"
          />
        </div>
      </template>
    </template>
  </UHeader>
</template>
