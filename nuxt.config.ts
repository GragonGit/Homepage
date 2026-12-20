// https://nuxt.com/docs/api/configuration/nuxt-config
import { readdirSync } from 'node:fs'

const baseURL = process.env.NUXT_APP_BASE_URL ?? '/'

const projectRoutes = readdirSync(new URL('./content/projects', import.meta.url))
  .filter(file => file.endsWith('.md'))
  .map(file => `/projects/${file.slice(0, -'.md'.length).toLowerCase()}`)

export default defineNuxtConfig({
  compatibilityDate: '2026-08-25',
  devtools: { enabled: true },
  css: ['~/assets/style/main.sass'],
  ssr: false,

  app: {
    head: {
      title: "Homepage",
      htmlAttrs: {
        lang: 'en',
      },
      link: [
        { rel: 'icon', type: 'image/x-icon', href: `${baseURL}favicon.ico` },
      ]
    }
  },

  router: {
    options: {
      scrollBehaviorType: "smooth"
    }
  },

  vite: {
    optimizeDeps: {
      include: [
        '@vue/devtools-core',
        '@vue/devtools-kit',
      ]
    }
  },

  nitro: {
    prerender: {
      routes: projectRoutes,
      autoSubfolderIndex: false
    }
  },

  runtimeConfig: {
    public: {
      contactEmail: '',
      linkedinUrl: ''
    }
  },

  modules: [
    '@nuxt/eslint',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/content'
  ],

  image: {
    provider: 'none'
  },

  icon: {
    provider: 'none',
    fallbackToApi: false,
    iconifyApiEndpoint: '',
    clientBundle: {
      scan: {
        globInclude: ['app/**/*.{vue,ts}', 'content/**/*.md']
      }
    }
  },

  content: {
    build: {
      markdown: {
        toc: {
          depth: 2
        }
      }
    },
    renderer: {
      anchorLinks: {
        h2: false,
        h3: false,
        h4: false
      }
    }
  }
})