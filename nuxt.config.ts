// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({

  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules:['nuxt-primevue','@nuxtjs/tailwindcss','@primevue/nuxt-module','@pinia/nuxt','@pinia-plugin-persistedstate/nuxt'],
  ssr: false,
  nitro: {
    experimental: {
      wasm: true
    }
  },
  primevue: {
    //importTheme: {from: '~/assets/themes/mytheme.js'},
    cssLayerOrder: 'reset,primevue'
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    layoutTransition: { name: 'layout', mode: 'out-in' },
    head: {
      
    },
  },
css: ['primevue/resources/themes/aura-light-blue/theme.css','primeicons/primeicons.css','~/assets/css/tailwind.css','~/assets/css/style.css'],
  components: {
    global: true,
    dirs: ['~/components']
  },
  //css: ['~/assets/css/tailwind.css','primeicons/primeicons.css'],
})