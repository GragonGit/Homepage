<template>
<Transition name="fade">
  <div v-if="isVisible" class="app-top">
    <AppCard label="Back to top" icon="material-symbols:arrow-upward-alt" icon-only border-width="--border-s"
      @click="scrollToTop" />
  </div>
</Transition>
</template>

<script setup lang="ts">
const SCROLL_THRESHOLD = 300

const isVisible = ref(false)

function handleScroll() {
  isVisible.value = window.scrollY > SCROLL_THRESHOLD
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style lang="sass" scoped>
.app-top
  position: fixed
  right: 1.5rem
  bottom: 1.5rem

  width: 3rem

  z-index: 50

.fade-enter-active,
.fade-leave-active
  transition: opacity 0.2s ease, transform 0.2s ease

.fade-enter-from,
.fade-leave-to
  opacity: 0
  transform: translateY(0.5rem)
</style>