<script setup lang="ts">
import { RouterLink, useRouter } from 'vue-router'
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useToast } from 'vue-toastification'
import { useUserStore } from '@/stores/user'
import UserDropdown from './UserDropdown.vue'

const userStore = useUserStore()
const router = useRouter()
const toast = useToast()
const isUserOpen = ref(false)
const userAreaRef = ref<HTMLElement | null>(null)

const handleClickOutside = (evt: MouseEvent) => {
  const target = evt.target as Node
  if (userAreaRef.value && !userAreaRef.value.contains(target)) {
    isUserOpen.value = false
  }
}

const handleLogout = () => {
  userStore.logout()
  router.push('/').then(() => {
    toast.success('登出成功')
  })
  isUserOpen.value = false
}

const handleClose = () => {
  isUserOpen.value = false
}

onMounted(() => {
  window.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  window.removeEventListener('click', handleClickOutside)
})
</script>

<template>
  <div
    class="flex gap-4 md:gap-6 lg:gap-10 font-sans flex-col md:flex-row items-stretch md:items-center"
  >
    <RouterLink to="/splendid" class="text-neutral-800 py-3 md:py-0 hover:text-primary-900 transition-colors"
      >閃耀的理念</RouterLink
    >
    <RouterLink to="/service" class="text-neutral-800 py-3 md:py-0 hover:text-primary-900 transition-colors"
      >服務項目</RouterLink
    >
    <RouterLink to="/news" class="text-neutral-800 py-3 md:py-0 hover:text-primary-900 transition-colors"
      >最新消息</RouterLink
    >
    <RouterLink to="/contact" class="text-neutral-800 py-3 md:py-0 hover:text-primary-900 transition-colors"
      >聯絡我們</RouterLink
    >
    <RouterLink to="/meeting-room-list" class="text-neutral-800 py-3 md:py-0 hover:text-primary-900 transition-colors"
      >會議室租借</RouterLink
    >

    <!-- 未登入：顯示會員登入按鈕 -->
    <RouterLink
      v-if="!userStore.isLoggedIn"
      to="/login"
      type="button"
      class="inline-flex items-center justify-center font-medium gap-1 md:w-[120px] rounded-lg bg-primary-900 pl-3 pr-4 py-2.5 text-neutral-100 hover:bg-primary-800 transition-colors"
    >
      <Icon icon="material-symbols:person" class="w-6 h-6" />
      <span>會員登入</span>
    </RouterLink>

    <!-- 已登入：顯示 User 狀態 -->
    <div v-else ref="userAreaRef" class="relative">
      <button
        type="button"
        @click="isUserOpen = !isUserOpen"
        class="inline-flex font-medium items-center gap-1 py-2.5 md:w-auto w-full justify-between md:justify-start hover:text-primary-900"
        :class="isUserOpen ? 'text-primary-900' : 'text-neutral-800'"
      >
        <Icon
          icon="material-symbols:person"
          class="w-6 h-6"
          :class="isUserOpen ? 'text-primary-900' : ''"
        />
      </button>
      <div class="">
        <UserDropdown v-if="isUserOpen" @logout="handleLogout" @close="handleClose" />
      </div>
    </div>
  </div>
</template>
