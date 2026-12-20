<template>
  <Transition name="fade">
  <template v-if="isVisible">
      <nav class="nav-container">
        <AppCard v-for="nav in navbarNavigation" :key="nav.label" v-bind="nav" icon-only border-width="--border-s"
          class="nav-item" :active="getSectionId(nav.url) === highlightedSection" />
      </nav>
    </template>
  </Transition>
</template>

<script setup lang="ts">
const SCROLL_THRESHOLD = 300

const nuxtApp = useNuxtApp()

const isVisible = ref(false)
const isAtBottom = ref(false)
const activeSection = ref<string | null>(null)
const lastSection = ref<string | null>(null)

const highlightedSection = computed(() => isAtBottom.value && lastSection.value ? lastSection.value : activeSection.value)

let observer: IntersectionObserver | null = null

function handleScroll() {
  isVisible.value = window.scrollY > SCROLL_THRESHOLD
  isAtBottom.value = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1
}

function getSectionId(url: string) {
  return url.startsWith('/#') ? url.slice(2) : url
}

function setupObserver() {
  observer?.disconnect()
  activeSection.value = null

  const sections = navbarNavigation
    .map(nav => document.getElementById(getSectionId(nav.url)))
    .filter((el): el is HTMLElement => el !== null)

  lastSection.value = sections.at(-1)?.id ?? null

  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.find(entry => entry.isIntersecting)
      if (visible) {
        activeSection.value = visible.target.id
      }
    },
    {
      rootMargin: '-20% 0px -75% 0px',
      threshold: 0,
    }
  )

  sections.forEach(section => observer!.observe(section))
}

const removePageFinishHook = nuxtApp.hook('page:finish', setupObserver)

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
  setupObserver()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  removePageFinishHook()
  observer?.disconnect()
})
</script>

<style lang="sass" scoped>
.nav-container
  position: fixed
  right: 1.5rem
  top: 1.5rem

  display: flex
  flex-direction: column
  gap: 0.5rem

  z-index: 50

.nav-item
  width: 3rem

.fade-enter-active,
.fade-leave-active
  transition: opacity 0.2s ease, transform 0.2s ease

.fade-enter-from,
.fade-leave-to
  opacity: 0
  transform: translateX(0.5rem)
</style>