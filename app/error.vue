<template>
<main>
  <section>
    <div class="content">
      <h1>{{ status }}</h1>
      <p class="subheader">{{ heading }}</p>
      <p>{{ text }}</p>
      <nav>
        <AppCard v-for="link in navbarNavigation" :key="link.label" v-bind="link" />
      </nav>
    </div>
  </section>
</main>
<AppFooter />
</template>

<script lang="ts" setup>
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const status = computed(() => props.error.status ?? 500)
const isNotFound = computed(() => status.value === 404)

const heading = computed(() => isNotFound.value ? 'Page not found' : 'Something went wrong')
const text = computed(() => isNotFound.value
  ? "The page you're looking for doesn't exist or has moved."
  : 'An unexpected error occurred. Please try again later.')

useSeoMeta({
  title: computed(() => `${heading.value} – Tristan`)
})

// unhead drops this page's head update when the error happens during app startup
const head = injectHead()
onNuxtReady(() => head.invalidate())
</script>

<style lang="sass" scoped>
section
  min-height: 100svh

  display: flex
  flex-direction: column
  justify-content: center

.content
  max-width: 70rem

h1
  margin-block: 1rem 2rem

  display: flex
  align-items: baseline
  gap: clamp(0.75rem, 2vw, 1.5rem)

  color: var(--accent)

  &::after
    content: ''
    display: block

    height: 1cap
    flex-grow: 1

    background-image: repeating-linear-gradient(45deg, var(--secondary), var(--secondary) 20px, transparent 20px, transparent 40px)

.subheader
  margin: 0
  padding: 0.75rem 0.25rem

  border: solid var(--secondary)
  border-width: var(--border-m) 0

  font-size: clamp(0.9rem, 4vw, 1.5rem)
  font-weight: 600
  text-transform: uppercase

nav
  margin: clamp(1.5rem, 6vw, 3rem) 0

  display: grid
  grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr))
  gap: clamp(1rem, 4vw, 1.5rem)
</style>
