import { addVitePlugin, defineNuxtModule } from '@nuxt/kit'

// @nuxt/content caches each collection's database dump in localStorage and reads a
// preview token from sessionStorage. The site works without either, so § 25 TDDDG
// would require consent for them. Without the cache the dump is fetched on each visit.
const CONTENT_DB_CLIENT_RE = /[\\/]@nuxt[\\/]content[\\/]dist[\\/]runtime[\\/]internal[\\/]database\.client\.js/
const WEB_STORAGE_RE = /\bwindow\.(?:localStorage|sessionStorage)\b/g
const NO_STORAGE = 'const __noWebStorage = { getItem: () => null, setItem: () => {} };\n'
const LOCAL_STORAGE_ACCESS_RE = /localStorage\s*\.\s*(?:getItem|setItem)\s*\(/

export default defineNuxtModule({
  meta: { name: 'no-content-local-storage' },
  setup() {
    addVitePlugin({
      name: 'no-content-local-storage',
      transform(code, id) {
        if (!CONTENT_DB_CLIENT_RE.test(id)) return
        return { code: NO_STORAGE + code.replace(WEB_STORAGE_RE, '__noWebStorage'), map: null }
      },
      generateBundle(_options, bundle) {
        for (const file of Object.values(bundle)) {
          const content = file.type === 'chunk' ? file.code : typeof file.source === 'string' ? file.source : ''
          if (LOCAL_STORAGE_ACCESS_RE.test(content)) {
            this.error(`${file.fileName} reads or writes localStorage: the privacy policy promises that the homepage stores nothing in the browser.`)
          }
        }
      }
    }, { server: false })
  }
})
