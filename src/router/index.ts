import { createRouter, createWebHashHistory } from 'vue-router'
import type { Lang } from '@/types'

// GitHub Pages sirve archivos estáticos: usamos hash history para evitar
// necesitar redirecciones de servidor.
const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    // Abrir una pregunta o cambiar un filtro solo modifica el query de la
    // misma ruta: no movemos la página o el acordeón se abre fuera de vista.
    if (to.path === from.path) return false
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0, behavior: 'smooth' }
  },
  routes: [
    // Raíz: el castellano es el único idioma publicado por ahora.
    {
      path: '/',
      redirect: '/es/',
    },

    // ── CASTELLANO ──────────────────────────────────────────────
    {
      path: '/es/',
      component: () => import('@/pages/HomePage.vue'),
      props: { lang: 'es' },
      meta: { lang: 'es' },
    },
    {
      path: '/es/alumnado/',
      component: () => import('@/pages/ColectivoPage.vue'),
      props: { lang: 'es', colectivo: 'alumnado' },
      meta: { lang: 'es' },
    },
    {
      path: '/es/familias/',
      component: () => import('@/pages/ColectivoPage.vue'),
      props: { lang: 'es', colectivo: 'familias' },
      meta: { lang: 'es' },
    },
    {
      path: '/es/profesorado/',
      component: () => import('@/pages/ColectivoPage.vue'),
      props: { lang: 'es', colectivo: 'profesorado' },
      meta: { lang: 'es' },
    },
    {
      path: '/es/legislacion/',
      component: () => import('@/pages/LegislacionPage.vue'),
      props: { lang: 'es' },
      meta: { lang: 'es' },
    },
    {
      path: '/es/legislacion/:id/',
      component: () => import('@/pages/LegislacionDetailPage.vue'),
      props: (route) => ({ lang: 'es', id: route.params.id }),
      meta: { lang: 'es' },
    },
    // Los artículos se retiraron del sitio público: sus URLs antiguas
    // redirigen a preguntas frecuentes para no dejar enlaces roscos.
    {
      path: '/es/articulos/:pathMatch(.*)*',
      redirect: '/es/preguntas/',
    },
    {
      path: '/es/preguntas/',
      component: () => import('@/pages/FaqPage.vue'),
      props: { lang: 'es' },
      meta: { lang: 'es' },
    },
    {
      path: '/es/resumen-mensual/',
      component: () => import('@/pages/NewsletterListPage.vue'),
      props: { lang: 'es' },
      meta: { lang: 'es' },
    },
    {
      path: '/es/resumen-mensual/:id/',
      component: () => import('@/pages/NewsletterDetailPage.vue'),
      props: (route) => ({ lang: 'es', id: route.params.id }),
      meta: { lang: 'es' },
    },
    // Las publicaciones visuales se integraron en preguntas frecuentes.
    {
      path: '/es/publicaciones/:pathMatch(.*)*',
      redirect: '/es/preguntas/',
    },
    {
      path: '/es/buscar/',
      component: () => import('@/pages/SearchPage.vue'),
      props: { lang: 'es' },
      meta: { lang: 'es' },
    },
    {
      path: '/es/sobre-el-observatorio/',
      component: () => import('@/pages/AboutPage.vue'),
      props: { lang: 'es' },
      meta: { lang: 'es' },
    },

    // ── VALENCIÀ: EN CONSTRUCCIÓN ───────────────────────────────
    // El contenido en valenciano se conserva en /content/va, pero queda
    // fuera de la navegación pública hasta completar su revisión editorial
    // y la verificación de la vigencia de la normativa citada.
    {
      path: '/va',
      component: () => import('@/pages/EnConstruccionPage.vue'),
      meta: { lang: 'es' },
    },
    {
      path: '/va/:pathMatch(.*)*',
      component: () => import('@/pages/EnConstruccionPage.vue'),
      meta: { lang: 'es' },
    },

    // 404
    {
      path: '/:pathMatch(.*)*',
      component: () => import('@/pages/NotFoundPage.vue'),
    },
  ],
})

// Sincronizar idioma activo con el router
router.beforeEach((to) => {
  const lang = to.meta.lang as Lang | undefined
  if (lang) {
    localStorage.setItem('ode-lang', lang)
    document.documentElement.lang = lang === 'va' ? 'ca-ES-valencia' : 'es-ES'
  }
})

export default router
