<script setup lang="ts">
import { plantData } from '../../shared/data/plants'

const featuredPlants = computed(() => {
  return plantData.slice(0, 3)
})
</script>
<template>
  <div class="mx-auto flex max-w-7xl items-start justify-between gap-8 px-4 pt-10 pb-20 sm:px-6 lg:px-8">
    <div class="flex flex-col">
      <h1 class="text-4xl font-bold">Got plants?</h1>
      <span class="text-4xl font-bold">Give them a new life</span>
      <p class="max-w-md text-xl my-10 sm:text-left">Share your plants, exchange cuttings, or find your next leafy companion. A little plant can make someone's day.</p>
      <div class="flex flex-col gap-4 sm:flex-row">
          <NuxtLink
            class="block border-2 border-black bg-pink-600 px-5 py-2.5 text-sm font-medium text-white shadow-[4px_4px_0_0_#000] transition hover:bg-pink-700"
            to="/plants"
          >
            Browse plants
          </NuxtLink>

          <NuxtLink
            class="block border-2 border-black bg-gray-100 px-5 py-2.5 text-sm font-medium text-pink-700 shadow-[4px_4px_0_0_#000] transition hover:text-pink-700/75 sm:block"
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
  <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <h3 class="mb-10 text-left text-4xl font-bold">How it works?</h3>
    <div class="grid grid-cols-1 gap-8 sm:grid-cols-3">
      <div class="flex flex-col items-center gap-3 border-2 border-black bg-white p-6 text-center shadow-[4px_4px_0_0_#000]">
        <img class="h-12 w-12" src="/images/magnifyingGlass.svg" alt="">
        <span class="text-2xl font-bold">01</span>
        <p class="text-lg">Find a plant</p>
      </div>
      <div class="flex flex-col items-center gap-3 border-2 border-black bg-white p-6 text-center shadow-[4px_4px_0_0_#000]">
        <img class="h-12 w-12" src="/images/mushroom.svg" alt="">
        <span class="text-2xl font-bold">02</span>
        <p class="text-lg">Choose how to share</p>
      </div>
      <div class="flex flex-col items-center gap-3 border-2 border-black bg-white p-6 text-center shadow-[4px_4px_0_0_#000]">
        <img class="h-12 w-12" src="/images/heart.svg" alt="">
        <span class="text-2xl font-bold">03</span>
        <p class="text-lg">Give it a new home</p>
      </div>
    </div>
  </section>
  <section class="mx-auto max-w-7xl px-6 py-16">
      <div class="mb-8 flex items-center justify-between">
        <h2 class="text-3xl font-bold">
          Featured Plants
        </h2>

        <NuxtLink to="/plants">
          View all plants →
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 gap-8 sm:grid-cols-3">
        <PlantList :plant-data="featuredPlants" />
      </div>
    </section>
</template>
