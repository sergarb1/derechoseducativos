<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, X, Search, BookOpen } from '@/utils/icons'
import { useLang } from '@/i18n'

const { t } = useLang()
const route = useRoute()
const menuOpen = ref(false)

const navLinks = computed(() => [
  { label: t.value.nav.students,    to: '/es/alumnado/',             icon: 'graduation-cap' },
  { label: t.value.nav.families,    to: '/es/familias/',             icon: 'users' },
  { label: t.value.nav.teachers,    to: '/es/profesorado/',          icon: 'book-open' },
  { label: t.value.nav.legislation, to: '/es/legislacion/',          icon: 'scale' },
  { label: t.value.nav.faq,         to: '/es/preguntas/',            icon: 'help-circle' },
])

const homeRoute = '/es/'
const searchRoute = '/es/buscar/'

function isActive(to: string) {
  return route.path.startsWith(to)
}
</script>

<template>
  <header class="sticky top-0 z-50 bg-white/85 backdrop-blur-2xl shadow-lg shadow-petrol-200/30 border-b border-white/40 rounded-b-[2rem] overflow-hidden transition-all duration-300">
    <!-- Barra decorativa superior -->
    <div class="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-petrol-400 via-teal-400 to-petrol-500" aria-hidden="true" />
    <!-- Fondo degradado sutil -->
    <div class="absolute inset-0 bg-gradient-to-b from-petrol-50/30 to-transparent pointer-events-none" aria-hidden="true" />

    <!-- Skip link -->
    <a href="#main-content" class="skip-link">{{ t.nav.skipToContent }}</a>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
      <div class="flex items-center justify-between h-16 gap-4">

        <!-- Logotipo -->
        <RouterLink :to="homeRoute" class="flex items-center gap-2.5 group flex-shrink-0" aria-label="Inicio — Derechos educativos - Comunidad Valenciana">
          <div class="relative rounded-xl overflow-hidden shadow-md shadow-petrol-100/60 group-hover:shadow-petrol-200 transition-all duration-500 bg-petrol-600 p-1.5">
            <div class="absolute inset-0 bg-gradient-to-br from-teal-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
            <BookOpen class="w-5 h-5 text-white relative z-20" aria-hidden="true" />
          </div>
          <div class="hidden sm:block leading-tight">
            <div class="text-xs font-black text-petrol-900 tracking-tight uppercase font-outfit">Derechos educativos</div>
            <div class="text-[10px] text-petrol-500 font-semibold tracking-wide">Comunidad Valenciana</div>
          </div>
        </RouterLink>

        <!-- Navegación escritorio -->
        <nav
          class="hidden xl:flex items-center gap-0.5 bg-gradient-to-r from-gray-50/80 to-white/80 p-1.5 rounded-2xl border border-gray-200/60 backdrop-blur-md shadow-sm"
          aria-label="Navegación principal"
        >
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="text-[9px] uppercase tracking-widest font-bold transition-all duration-300 flex items-center gap-0.5 px-2 py-1.5 rounded-lg whitespace-nowrap"
            :class="isActive(link.to)
              ? 'bg-gradient-to-r from-petrol-700 to-teal-600 text-white shadow-md shadow-petrol-200 scale-105'
              : 'text-gray-600 hover:text-petrol-700 hover:bg-white hover:shadow-md'"
          >
            {{ link.label }}
          </RouterLink>
        </nav>

        <!-- Acciones derechas -->
        <div class="flex items-center gap-2 flex-shrink-0">
          <!-- Búsqueda -->
          <RouterLink
            :to="searchRoute"
            class="p-2 rounded-xl text-gray-500 hover:text-petrol-600 hover:bg-petrol-50 transition-all duration-200"
            :aria-label="t.nav.search"
          >
            <Search class="w-4 h-4" aria-hidden="true" />
          </RouterLink>

          <!-- Menú móvil -->
          <button
            class="xl:hidden p-2 rounded-xl text-gray-500 hover:text-petrol-600 hover:bg-petrol-50 transition-all duration-200"
            @click="menuOpen = !menuOpen"
            :aria-label="menuOpen ? t.nav.closeMenu : t.nav.openMenu"
            :aria-expanded="menuOpen"
            aria-controls="mobile-menu"
          >
            <X v-if="menuOpen" class="w-5 h-5" aria-hidden="true" />
            <Menu v-else class="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

    <!-- Menú móvil -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="menuOpen"
        id="mobile-menu"
        class="xl:hidden border-t border-gray-100/80 bg-white/95 backdrop-blur-xl"
      >
        <nav class="max-w-7xl mx-auto px-4 py-4 grid grid-cols-2 gap-1.5" aria-label="Navegación móvil">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200"
            :class="isActive(link.to)
              ? 'bg-gradient-to-r from-petrol-700 to-teal-600 text-white shadow-sm'
              : 'text-gray-700 hover:bg-petrol-50 hover:text-petrol-700'"
            @click="menuOpen = false"
          >
            {{ link.label }}
          </RouterLink>
        </nav>
      </div>
    </Transition>
  </header>
</template>
