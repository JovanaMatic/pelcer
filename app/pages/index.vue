<script setup lang="ts">
</script>
<template>
  <div class="mx-auto flex max-w-7xl items-start justify-between gap-8 px-4 pt-10 pb-20 sm:px-6 lg:px-8">
    <div class="flex flex-col">
      <h1 class="text-4xl font-bold">Got plants?</h1>
      <h1 class="text-4xl font-bold">Give them a new life</h1>
      <p class="max-w-md text-xl my-10">Share your plants, exchange cuttings, or find your next leafy companion. A little plant can make someone's day.</p>
      <div class="sm:flex sm:gap-4">
          <NuxtLink
            class="block border-2 border-black bg-pink-600 px-5 py-2.5 text-sm font-medium text-white shadow-[4px_4px_0_0_#000] transition hover:bg-pink-700"
            href="/plants"
          >
            Browse plants
          </NuxtLink>

          <NuxtLink
            class="hidden border-2 border-black bg-gray-100 px-5 py-2.5 text-sm font-medium text-pink-700 shadow-[4px_4px_0_0_#000] transition hover:text-pink-700/75 sm:block"
            to="/share"
          >
            Share a plant
          </NuxtLink>
        </div>
    </div>
    <div>
      <img class="w-full max-w-xs origin-bottom hover:animate-sway" src="/images/piranahPlant.svg" alt="Piranha plant" />
    </div>
  </div>
</template>
