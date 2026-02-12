<script setup lang="ts">
interface Emits {
  (e: 'profile'): void
  (e: 'orders'): void
  (e: 'myOffice'): void
  (e: 'settings'): void
  (e: 'logout'): void
  (e: 'close'): void
}

const emit = defineEmits<Emits>()

const closeDropdown = () => emit('close')
const handleProfile = () => {
  emit('profile')
  closeDropdown()
}
const handleOrders = () => {
  emit('orders')
  closeDropdown()
}
const handleMyOffice = () => {
  emit('myOffice')
  closeDropdown()
}
const handleLogout = () => {
  emit('logout')
  closeDropdown()
}
</script>

<template>
  <div
    class="absolute right-0 mt-2 w-[200px] rounded-2xl bg-neutral-100 shadow-lg border border-neutral-300 z-50 flex flex-col"
  >
    <RouterLink
      to="/member"
      class="w-full font-noto text-left p-4 text-neutral-700 hover:bg-neutral-200 rounded-t-2xl"
      @click="handleProfile"
      >會員資料</RouterLink
    >
    <RouterLink
      to="/record"
      class="w-full font-noto text-left p-4 text-neutral-700 hover:bg-neutral-200"
      @click="handleOrders"
      >借用紀錄</RouterLink
    >
    <RouterLink
      to="/my-office"
      class="w-full font-noto text-left p-4 text-neutral-700 hover:bg-neutral-200"
      @click="handleMyOffice"
      >我的辦公空間</RouterLink
    >
    <button
      class="w-full font-noto text-left p-4 text-red hover:bg-neutral-200 rounded-b-2xl"
      @click="handleLogout"
    >
      登出
    </button>
  </div>
</template>
