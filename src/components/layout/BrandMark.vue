<script setup lang="ts">
withDefaults(defineProps<{ size?: 'sm' | 'md' }>(), { size: 'md' })
</script>

<template>
  <span
    class="relative inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-petrol-800 via-petrol-600 to-teal-500 shadow-lg shadow-petrol-300/50 ring-1 ring-white/25 overflow-hidden flex-shrink-0"
    :class="size === 'sm' ? 'w-9 h-9' : 'w-10 h-10'"
    aria-hidden="true"
  >
    <!-- Brillo superior -->
    <span class="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-teal-200/40 blur-md" />

    <!-- Libro abierto -->
    <svg viewBox="0 0 24 24" fill="none" class="relative w-[64%] h-[64%]">
      <path
        d="M12 7.2C10.3 5.9 8 5.5 5.8 6.1v11.3c2.2-.5 4.5-.2 6.2 1 1.7-1.2 4-1.5 6.2-1V6.1C16 5.5 13.7 5.9 12 7.2Z"
        fill="#ffffff"
        fill-opacity=".97"
      />
      <path d="M12 7.2v11.2" stroke="#0d4a52" stroke-width="1.4" stroke-linecap="round" />
      <path
        d="M8.4 9.6c.9-.2 1.7-.2 2.5.1M8.4 12.2c.9-.2 1.7-.2 2.5.1"
        stroke="#66c9d1"
        stroke-width="1.1"
        stroke-linecap="round"
      />
    </svg>

    <!-- Acento ámbar -->
    <span class="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 ring-2 ring-petrol-700/70" />
  </span>
</template>
