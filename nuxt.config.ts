// https://nuxt.com/docs/api/configuration/nuxt-config
import { readdirSync } from 'node:fs'
import { siteDescription, siteTitle } from './app/utils/site'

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
      title: siteTitle,
      htmlAttrs: {
        lang: 'en',
      },
      meta: [
        { name: 'description', content: siteDescription },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: siteTitle },
        { property: 'og:description', content: siteDescription },
        { name: 'twitter:card', content: 'summary' },
      ],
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