<script setup lang="ts">
const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/plants', label: 'Plants' },
  { to: '/privacy', label: 'Privacy' },
]

const mobileLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/plants', label: 'Plants' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/share', label: 'Share' },
]

const linkClass =
  'border-2 border-transparent px-3 py-1.5 text-black font-bold transition hover:text-black/75 aria-[current=page]:border-black aria-[current=page]:bg-pink-600 aria-[current=page]:text-white aria-[current=page]:shadow-[4px_4px_0_0_#000]'

const mobileLinkClass =
  'border-2 border-transparent px-3 py-1.5 text-black font-bold transition hover:text-black/75 aria-[current=page]:text-pink-600'

const menuOpen = ref(false)
const headerRef = ref<HTMLElement | null>(null)

// Close the mobile menu on Escape or a click anywhere outside the header.
const onDocClick = (e: MouseEvent) => {
  if (menuOpen.value && !headerRef.value?.contains(e.target as Node)) menuOpen.value = false
}
const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') menuOpen.value = false
}
onMounted(() => {
  document.addEventListener('click', onDocClick)
  document.addEventListener('keydown', onKeydown)
})
onUnmounted(() => {
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onKeydown)
})
</script>
<template>
  <header ref="headerRef" class="sticky top-0 z-50 bg-lime-400">
  <div class="mx-auto flex max-w-7xl items-end gap-8 border-b-2 border-black px-4 pt-8 pb-6 sm:px-6 lg:px-8">
    <NuxtLink to="/">
      <span class="sr-only">Home</span>
      <img class=" block h-32" src="/images/logoBlack.svg" alt="Home" />
    </NuxtLink>

    <div class="flex flex-1 items-center justify-end md:justify-between">
      <nav aria-label="Global" class="hidden md:block">
        <ul class="flex items-center gap-6 text-sm">
          <li v-for="link in links" :key="link.to">
            <NuxtLink :class="linkClass" :to="link.to">{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-4">
        <div class="sm:flex sm:gap-4">
          <NuxtLink
            class="hidden border-2 border-black bg-gray-100 px-5 py-2.5 text-sm font-medium text-pink-700 shadow-[4px_4px_0_0_#000] transition hover:text-pink-700/75 sm:block"
            to="/share"
          >
          Share
          </NuxtLink>
        </div>

        <button
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          class="block rounded-sm bg-gray-100 p-2.5 text-gray-600 transition hover:text-gray-600/75 md:hidden"
          @click="menuOpen = !menuOpen"
        >
          <span class="sr-only">Toggle menu</span>
          <svg
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            class="size-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>
  </div>
  <nav
    v-if="menuOpen"
    id="mobile-menu"
    aria-label="Mobile"
    class="absolute inset-x-0 top-full w-full border-b border-gray-200 bg-white p-4 shadow-sm md:hidden"
  >
    <ul class="space-y-1">
      <li v-for="link in mobileLinks" :key="link.to">
            <NuxtLink :class="mobileLinkClass" :to="link.to" @click="menuOpen = false">{{ link.label }}</NuxtLink>
          </li>
    </ul>
  </nav>
</header>
</template>