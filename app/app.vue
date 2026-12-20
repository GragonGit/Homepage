<template>
<AppNavbar />
<NuxtPage class="page" />
<AppFooter />
<!-- <AppTop /> -->
</template>

<script lang="ts" setup>
useSeoMeta({
  title: siteTitle,
  description: siteDescription,
  ogTitle: siteTitle,
  ogDescription: siteDescription
})
</script>

<style lang="sass" scoped>
.page
  min-height: 100lvh
</style>