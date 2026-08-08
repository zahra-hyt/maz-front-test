export default defineNuxtConfig({
    compatibilityDate: '2026-08-08',

    devtools: { enabled: false },

    modules: ['@nuxtjs/tailwindcss'],

    css: ['~/assets/css/main.css'],

    runtimeConfig: {
        public: {
            apiBase:
                process.env.NUXT_PUBLIC_API_BASE || 'https://fakestoreapi.com',
            siteUrl:
                process.env.NUXT_PUBLIC_SITE_URL || ''
        }
    },

    app: {
        head: {
            htmlAttrs: {
                lang: 'fa',
                dir: 'rtl'
            },

            title: 'فهرست محصولات',

            meta: [
                {
                    name: 'description',
                    content:
                        'Frontend technical challenge built with Nuxt 3 and Fake Store API.'
                },
                {
                    name: 'viewport',
                    content: 'width=device-width, initial-scale=1'
                },
                {
                    name: 'theme-color',
                    content: '#ed0054'
                }
            ]
        }
    }
})
