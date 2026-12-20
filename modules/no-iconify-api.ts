import { addVitePlugin, defineNuxtModule } from '@nuxt/kit'

// Hosts @iconify/vue contacts to download icons on demand.
const ICONIFY_API_HOSTS = ['api.iconify.design', 'api.simplesvg.com', 'api.unisvg.com']

const hostPattern = ICONIFY_API_HOSTS.map(host => host.replaceAll('.', '\\.')).join('|')
const API_URL_RE = new RegExp(`(["'])https://(?:${hostPattern})\\1`, 'g')
const ICONIFY_VUE_RE = /[\\/]@iconify[\\/]vue[\\/]dist[\\/]/

export default defineNuxtModule({
  meta: { name: 'no-iconify-api' },
  setup() {
    addVitePlugin({
      name: 'no-iconify-api',
      transform(code, id) {
        if (!ICONIFY_VUE_RE.test(id)) return
        return { code: code.replace(API_URL_RE, '""'), map: null }
      },
      generateBundle(_options, bundle) {
        for (const file of Object.values(bundle)) {
          const content = file.type === 'chunk' ? file.code : typeof file.source === 'string' ? file.source : ''
          const host = ICONIFY_API_HOSTS.find(h => content.includes(h))
          if (host) {
            this.error(`${file.fileName} contains "${host}": icons must be bundled, not loaded from the Iconify API.`)
          }
        }
      }
    }, { server: false })
  }
})
