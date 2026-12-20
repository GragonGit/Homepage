<template>
<div class="card" :class="{ 'is-active': active }" :style="borderWidthStyle">
  <Icon :name="icon" />
  <NuxtLink v-if="url" :to="url" :target :aria-label="label" :aria-current-value="url.includes('#') ? 'false' : undefined" />
  <button v-else type="button" :aria-label="label" :aria-expanded="expanded" />
  <span v-if="!iconOnly" class="label">{{ label }}</span>
</div>
</template>

<script lang="ts" setup>
const props = withDefaults(defineProps<{
  label: string
  url?: string
  icon?: string
  iconOnly?: boolean

  borderWidth?: string
  active?: boolean
  expanded?: boolean
}>(), {
  url: undefined,
  icon: 'material-symbols:cookie',
  borderWidth: '--border-m',
  expanded: undefined
})

const target = computed(() => /^https?:\/\//.test(props.url ?? '') ? '_blank' : undefined)

const borderWidthStyle = computed(() => ({
  '--border-width': `var(${props.borderWidth})`
}))
</script>

<style lang="sass" scoped>
@use '~/assets/style/mixins' as *

.card
  box-sizing: border-box

  position: relative
  aspect-ratio: 1

  border: solid var(--secondary)
  border-width: var(--border-width)

  display: flex
  flex-direction: column
  align-items: center
  justify-content: stretch
  gap: 0.5rem

  padding: clamp(0.1rem, 10%, 1.5rem)

  background-color: var(--primary)

  cursor: pointer

  @include hover-or-focus((':has(:focus-visible)', '.is-active'))
    transform: translate(-4px, -4px)
    box-shadow: 4px 4px 0px 0px var(--secondary)

a, button
  position: absolute
  inset: 0
  font-size: 0

  z-index: 2

button
  padding: 0
  border: none
  background: none
  cursor: pointer

.iconify
  width: auto
  height: 0
  flex-grow: 1
  aspect-ratio: 1

  color: var(--secondary)

.label
  flex-shrink: 0

  font-size: clamp(1rem, 4vw, 1.5rem)
  font-weight: 600
  text-transform: uppercase

  color: var(--secondary)
</style>