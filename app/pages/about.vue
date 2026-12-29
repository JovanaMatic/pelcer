<script setup lang="ts">
const CLOSED = '/images/plant/plantOpen.svg'
const GIF = '/images/plant/plantGif.gif'

const plantSrc = ref(CLOSED)
// Swap to the gif on hover (it plays); back to the static frame on leave (it stops).
// The timestamp forces the gif to restart from frame 0 on every hover.
const playGif = () => { plantSrc.value = `${GIF}?t=${Date.now()}` }
const stopGif = () => { plantSrc.value = CLOSED }
</script>
<template>
  <div class="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-16 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
    <div class="flex max-w-xl flex-col gap-8">
      <div class="border-2 border-black bg-white p-6 shadow-[4px_4px_0_0_#000]">
        <h1 class="mb-3 text-3xl font-bold">About us</h1>
        <p class="text-gray-800">Pelcer is a place for plant lovers to share the greenery they have and discover plants growing in someone else's home. Whether you have extra cuttings, a plant looking for a new home, or you're searching for your next leafy companion, you're welcome here.</p>
      </div>
      <div class="border-2 border-black bg-white p-6 shadow-[4px_4px_0_0_#000]">
        <h2 class="mb-3 text-2xl font-bold">Why share plants?</h2>
        <p class="text-gray-800">Plants grow, homes change, and sometimes we have more greenery than we can care for. Instead of letting a plant go to waste, give it a chance to thrive somewhere new.</p>
      </div>
      <div class="border-2 border-black bg-white p-6 shadow-[4px_4px_0_0_#000]">
        <h2 class="mb-3 text-2xl font-bold">How does it work?</h2>
        <ul class="list-disc space-y-1 pl-5 text-gray-800">
          <li>Browse available plants.</li>
          <li>Find one you'd like to adopt, exchange, or receive.</li>
          <li>Contact the person sharing it and arrange the details.</li>
        </ul>
      </div>
    </div>
    <div class="flex justify-center">
      <img
        :src="plantSrc"
        @mouseenter="playGif"
        @mouseleave="stopGif"
        alt="Chomping plant — hover to animate"
        class="h-80 w-auto cursor-pointer"
      />
    </div>
  </div>
</template>
