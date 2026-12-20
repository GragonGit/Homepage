<template>
<div class="project-display">
  <ProjectsImage v-bind="image" />
  <p>{{ description }}</p>

  <div class="footer">
    <ul v-if="techStack.length" class="tech-stack">
      <li v-for="tech in techStack" :key="tech.label">
        <NuxtLink v-if="tech.url" :to="tech.url" target="_blank" class="tech">
          <Icon :name="tech.icon ?? 'material-symbols:cookie'" />
          <span>{{ tech.label }}</span>
        </NuxtLink>
        <span v-else class="tech">
          <Icon :name="tech.icon ?? 'material-symbols:cookie'" />
          <span>{{ tech.label }}</span>
        </span>
      </li>
    </ul>

    <NuxtLink :to="to" class="learn-more">Learn More</NuxtLink>
  </div>
</div>
</template>

<script lang="ts" setup>
defineProps<{
  image: Image
  description: string
  techStack: AppCard[]
  to: string
}>()
</script>

<style lang="sass" scoped>
@use '~/assets/style/mixins' as *

.project-display
  height: 100%

  display: flex
  flex-direction: column

.footer
  margin-top: auto

  display: flex
  flex-direction: column

.tech-stack
  display: flex
  flex-wrap: wrap
  gap: 0.75rem

  margin-block: 0.5rem 1.5rem
  padding: 0

  list-style: none

.tech
  display: inline-flex
  align-items: center
  gap: 0.5rem

  padding: 0.4rem 0.75rem

  border: var(--border-s) solid var(--secondary)
  background-color: var(--primary)
  color: var(--secondary)

  font-size: 1rem
  font-weight: 600
  text-transform: uppercase

  .iconify
    width: 1.5rem
    height: 1.5rem

a.tech
  @include hover-or-focus
    transform: translate(-4px, -4px)
    box-shadow: 4px 4px 0 0 var(--secondary)
    color: var(--secondary)

.learn-more
  align-self: flex-start

  text-decoration: underline
  text-transform: uppercase
</style>
