<template>
<footer>
  <div class="content">
    <div class="links links--nav">
      <nav>
        <NuxtLink v-for="link in footerMainNavigation" :key="link.url" :to="link.url"
          :aria-current-value="link.url.includes('#') ? 'false' : undefined">{{ link.label }}</NuxtLink>
      </nav>
      <nav>
        <NuxtLink v-for="link in contactNavigation" :key="link.url" target="_blank" :to="link.url">{{ link.label }}</NuxtLink>
      </nav>
    </div>
    <hr noshade>
    <div class="links links--legal">
      <span>© {{ new Date().getFullYear() }} Tristan. All rights reserved.</span>
      <nav>
        <NuxtLink v-for="link in legalNavigation" :key="link.url" :to="link.url" target="_blank">{{ link.label }}</NuxtLink>
      </nav>
    </div>
  </div>
</footer>
</template>

<script lang="ts" setup>
const contactNavigation = useContactNavigation()
</script>

<style lang="sass" scoped>
footer
  --primary: var(--theme-black)
  --secondary: var(--theme-white)
  
  border-bottom: var(--border-s) solid var(--accent)

  display: flex
  flex-direction: column
  align-items: stretch
  justify-content: center

  padding: 2rem

  font-size: 1rem

  color: var(--secondary)
  background-color: var(--primary)

  & a
    font-size: 1rem

.content
  max-width: 60rem

.links
  display: flex
  flex-wrap: wrap
  justify-content: space-between
  gap: 1.5rem 2rem

nav
  display: flex
  flex-direction: row
  flex-wrap: wrap
  gap: 1rem

  & > a
    text-transform: capitalize

hr
  border: var(--border-xs) solid var(--secondary)

@media (max-width: 1100px)
  footer
    padding-bottom: 5.5rem

@media (max-width: 640px)
  footer
    padding-inline: 0

  .links--nav
    display: grid
    grid-template-columns: 1fr 1fr

    nav
      flex-direction: column
      gap: 0.75rem

  .links--legal
    flex-direction: column
    gap: 1rem

    span
      order: 1
</style>