export default defineNuxtConfig({
  compatibilityDate: '2026-10-05',

  ssr: false,

  ui: {
    fonts: false,
  },

  css: ['~/assets/css/main.css'],

  modules: ['@nuxt/ui'],

  devtools: {
    enabled: false,
  },
})
