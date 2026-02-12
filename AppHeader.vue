<script setup lang="ts">
import { computed, ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import NavMenu from './NavMenu.vue'
import MobileMenu from './MobileMenu.vue'

const isMobileMenuOpen = ref(false)
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const route = useRoute()
const isHome = computed(() => route.path === '/')
const isScrolledPastBanner = ref(false)

// 監聽滾動事件
const handleScroll = () => {
  if (!isHome.value) {
    isScrolledPastBanner.value = false
    return
  }

  const bannerSection = document.getElementById('home-banner')
  if (!bannerSection) {
    isScrolledPastBanner.value = false
    return
  }

  const bannerBottom = bannerSection.offsetTop + bannerSection.offsetHeight
  const scrollTop = window.scrollY || document.documentElement.scrollTop
  
  isScrolledPastBanner.value = scrollTop >= bannerBottom
}

let scrollListenerAdded = false

const setupScrollListener = () => {
  if (scrollListenerAdded) return
  handleScroll() // 初始檢查
  window.addEventListener('scroll', handleScroll, { passive: true })
  scrollListenerAdded = true
}

const removeScrollListener = () => {
  if (!scrollListenerAdded) return
  window.removeEventListener('scroll', handleScroll)
  scrollListenerAdded = false
  isScrolledPastBanner.value = false
}

onMounted(() => {
  if (isHome.value) {
    setupScrollListener()
  }
})

onBeforeUnmount(() => {
  removeScrollListener()
})

// 當路由改變時，重新監聽
watch(
  () => route.path,
  (newPath) => {
    if (newPath === '/') {
      setupScrollListener()
    } else {
      removeScrollListener()
    }
  },
  { immediate: true }
)

watch(isMobileMenuOpen, (open) => {
  const body = document.body
  if (open) {
    body.style.overflow = 'hidden'
    body.style.touchAction = 'none'
  } else {
    body.style.overflow = ''
    body.style.touchAction = ''
  }
})
</script>

<template>
  <header
    :class="[
      'w-full fixed z-50 shadow-[0px_2px_8px_0px_#0000001A] transition-colors duration-300',
      isHome && !isScrolledPastBanner ? 'bg-[#FFFFFFBF]' : 'bg-neutral-100',
    ]"
  >
    <div class="mx-auto w-full max-w-[1440px]">
      <div class="flex items-center justify-between px-4">
        <div class="flex items-center">
          <RouterLink to="/">
            <img
              src="/images/logo/mlogo.svg"
              alt="logo"
              class="py-3 md:hidden"
              v-show="!isMobileMenuOpen"
            />
            <img src="/images/logo/logo.svg" alt="logo" class="py-3 hidden md:block" />
          </RouterLink>
        </div>

        <div class="hidden md:block">
          <NavMenu />
        </div>
        <button @click="toggleMobileMenu" class="md:hidden text-neutral-800" aria-label="開啟選單">
          <Icon icon="material-symbols:dehaze" class="w-6 h-6" />
        </button>
      </div>
      <MobileMenu :open="isMobileMenuOpen" @close="isMobileMenuOpen = false" />
    </div>
  </header>
</template>
