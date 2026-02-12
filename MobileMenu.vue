<script setup lang="ts">
import { RouterLink, useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import { useUserStore } from '@/stores/user'

interface Props {
  open: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{ close: [] }>()

const userStore = useUserStore()
const router = useRouter()
const toast = useToast()

const handleClose = () => emit('close')

const handleLinkClick = () => emit('close')

// 手機版登出
const handleLogout = () => {
  userStore.logout()
  emit('close')
  router.push('/').then(() => {
    toast.success('登出成功')
  })
}
</script>

<template>
  <Transition
    enter-active-class="transition-transform duration-300 ease-out"
    leave-active-class="transition-transform duration-300 ease-in"
    enter-from-class="-translate-y-full"
    enter-to-class="translate-y-0"
    leave-from-class="translate-y-0"
    leave-to-class="-translate-y-full"
  >
    <div
      v-if="open"
      class="fixed inset-0 z-50 bg-neutral-100 overflow-y-auto h-screen"
    >
      <!-- 關閉按鈕 -->
      <div class="flex items-start justify-end h-20 pt-4 pr-4">
        <button @click="handleClose" class="text-neutral-600" aria-label="關閉選單">
          <Icon icon="material-symbols:close-small" class="w-6 h-6" />
        </button>
      </div>

      <!-- 主選單 -->
      <div class="px-6">
        <nav class="flex flex-col items-start space-y-10 w-full border-t border-b border-neutral-400">
          <RouterLink to="/" class="font-sans text-neutral-900 mt-10 w-full" @click="handleLinkClick">首頁</RouterLink>
          <RouterLink to="/splendid" class="font-sans text-neutral-900 w-full" @click="handleLinkClick">閃耀的理念</RouterLink>
          <RouterLink to="/service" class="font-sans text-neutral-900 w-full" @click="handleLinkClick">服務項目</RouterLink>
          <RouterLink to="/news" class="font-sans text-neutral-900 w-full" @click="handleLinkClick">最新消息</RouterLink>
          <RouterLink to="/contact" class="font-sans text-neutral-900 w-full" @click="handleLinkClick">聯絡我們</RouterLink>
          <RouterLink to="/meeting-room-list" class="font-sans text-neutral-900 pb-10 w-full" @click="handleLinkClick">會議室租借</RouterLink>
        </nav>
      </div>

      <!-- 登入 / 已登入狀態 -->
      <div class="py-10 px-6">
        <!-- 未登入：顯示登入按鈕 -->
        <RouterLink
          v-if="!userStore.isLoggedIn"
          to="/login"
          @click="handleLinkClick"
          class="w-[120px] h-[44px] font-sans inline-flex items-center justify-center gap-1 rounded-lg bg-primary-900 text-neutral-100 font-medium"
        >
          <Icon icon="material-symbols:person" class="w-6 h-6" />
          <span>會員登入</span>
        </RouterLink>

        <!-- 已登入 -->
        <div v-else class="space-y-6 mb-6">
          <div class="flex items-center gap-1">
            <Icon icon="material-symbols:person" class="w-6 h-6 text-neutral-800" />
            <span class="font-sans text-neutral-800 font-medium">
              {{ userStore.member?.company_name || 'User Name' }}
            </span>
          </div>

          <RouterLink
            to="/profile"
            @click="handleLinkClick"
            class="font-sans text-neutral-900 block px-6"
          >
            會員資料
          </RouterLink>

          <RouterLink
            to="/borrow-record"
            @click="handleLinkClick"
            class="font-sans text-neutral-900 block px-6"
          >
            借用記錄
          </RouterLink>

          <button
            @click="handleLogout"
            class="font-sans text-red-600 px-6 mb-6"
          >
            登出
          </button>
          <hr class="border-neutral-400 px-6" />
        </div>


      </div>
    </div>
  </Transition>
</template>
