<script setup lang="ts">
</script>
<template>
  <header class="sticky top-0 z-50 bg-lime-400">
  <div class="mx-auto flex h-40 max-w-7xl items-center gap-8 border-b-2 border-black px-4 sm:px-6 lg:px-8">
    <NuxtLink to="/">
      <span class="sr-only">Home</span>
      <img class=" block h-34" src="/images/logoBlack.svg" alt="Home" />
    </NuxtLink>

    <div class="flex flex-1 items-center justify-end md:justify-between">
      <nav aria-label="Global" class="hidden md:block">
        <ul class="flex items-center gap-6 text-sm">
          <li>
            <NuxtLink class="text-black font-bold transition hover:text-black/75" to="/"> Home </NuxtLink>
          </li>

          <li>
            <NuxtLink class="text-black font-bold transition hover:text-black/75" to="/about"> About </NuxtLink>
          </li>

          <li>
            <NuxtLink class="text-black font-bold transition hover:text-black/75" to="/privacy"> Privacy </NuxtLink>
          </li>

          <li>
            <NuxtLink class="text-black font-bold transition hover:text-black/75" to="/plants"> Plants </NuxtLink>
          </li>

          <li>
            <NuxtLink class="text-black font-bold transition hover:text-black/75" to="/share"> Share </NuxtLink>
          </li>

        </ul>
      </nav>

      <div class="flex items-center gap-4">
        <div class="sm:flex sm:gap-4">
          <a
            class="block border-2 border-black bg-pink-600 px-5 py-2.5 text-sm font-medium text-white shadow-[4px_4px_0_0_#000] transition hover:bg-pink-700"
            href="#"
          >
            Login
          </a>

          <a
            class="hidden border-2 border-black bg-gray-100 px-5 py-2.5 text-sm font-medium text-pink-700 shadow-[4px_4px_0_0_#000] transition hover:text-pink-700/75 sm:block"
            href="#"
          >
            Register
          </a>
        </div>

        <button
          type="button"
          popovertarget="mobile-menu"
          aria-expanded="false"
          aria-controls="mobile-menu"
          class="block rounded-sm bg-gray-100 p-2.5 text-gray-600 transition hover:text-gray-600/75 md:hidden"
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
    id="mobile-menu"
    popover
    aria-label="Mobile"
    class="inset-x-0 top-16 bottom-auto m-0 h-auto w-full border-0 border-b border-gray-200 bg-white p-4 shadow-sm md:hidden"
  >
    <ul class="space-y-1">
      <li>
        <NuxtLink
          class="block rounded-md px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100"
          to="/"
        >
          Home
        </NuxtLink>
      </li>

      <li>
        <NuxtLink
          class="block rounded-md px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100"
          to="/about"
        >
          About
        </NuxtLink>
      </li>

      <li>
        <NuxtLink
          class="block rounded-md px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100"
          to="/privacy"
        >
          Privacy
        </NuxtLink>
      </li>

      <li>
        <NuxtLink
          class="block rounded-md px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100"
          to="/plants"
        >
          Plants
        </NuxtLink>
      </li>

      <li>
        <NuxtLink
          class="block rounded-md px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100"
          to="/share"
        >
          Share
        </NuxtLink>
      </li>
    </ul>
  </nav>
</header>
</template>