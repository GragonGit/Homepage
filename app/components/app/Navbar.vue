<template>
  <Transition name="fade">
    <nav v-if="isVisible" ref="navContainer" class="nav-container" :class="{ 'is-open': isOpen }">
      <AppCard label="Menu" :icon="isOpen ? 'material-symbols:close' : 'material-symbols:menu'" icon-only
        border-width="--border-s" class="nav-item nav-toggle" :expanded="isOpen" @click="isOpen = !isOpen" />
      <AppCard v-for="nav in navbarNavigation" :key="nav.label" v-bind="nav" icon-only border-width="--border-s"
        class="nav-item nav-link" :active="getSectionId(nav.url) === highlightedSection" @click="isOpen = false" />
    </nav>
  </Transition>
</template>

<script setup lang="ts">
const SCROLL_THRESHOLD = 300

const nuxtApp = useNuxtApp()

const navContainer = useTemplateRef('navContainer')

const isVisible = ref(false)
const isOpen = ref(false)
const isAtBottom = ref(false)
const activeSection = ref<string | null>(null)
const lastSection = ref<string | null>(null)

const highlightedSection = computed(() => isAtBottom.value && lastSection.value ? lastSection.value : activeSection.value)

let observer: IntersectionObserver | null = null

function handleScroll() {
  isVisible.value = window.scrollY > SCROLL_THRESHOLD
  isAtBottom.value = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1
}

function handleDocumentClick(event: MouseEvent) {
  if (isOpen.value && !navContainer.value?.contains(event.target as Node)) {
    isOpen.value = false
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape' || !isOpen.value) return

  isOpen.value = false
  if (navContainer.value?.contains(document.activeElement)) {
    navContainer.value.querySelector<HTMLButtonElement>('.nav-toggle button')?.focus()
  }
}

watch(isVisible, (visible) => {
  if (!visible) isOpen.value = false
})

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
  document.addEventListener('click', handleDocumentClick)
  document.addEventListener('keydown', handleKeydown)
  handleScroll()
  setupObserver()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.removeEventListener('click', handleDocumentClick)
  document.removeEventListener('keydown', handleKeydown)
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

@media (min-width: 1025px)
  .nav-container .nav-toggle
    display: none

@media (max-width: 1024px)
  .nav-container:not(.is-open) .nav-link
    display: none

.fade-enter-active,
.fade-leave-active
  transition: opacity 0.2s ease, transform 0.2s ease

.fade-enter-from,
.fade-leave-to
  opacity: 0
  transform: translateX(0.5rem)
</style>