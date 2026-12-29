<script setup lang="ts">
import type { plantData } from '../../shared/types/plantData'

const props = defineProps<{
  data: plantData
}>()
</script>
<template>
  <div class="overflow-hidden border-2 border-black bg-white shadow-[4px_4px_0_0_#000]">
  <img class="h-64 w-full object-contain opacity-24 sm:h-72" :src="data.image_path ? data.image_path : '/images/plantPlaceholder.svg'" alt="Sunset in the mountains">
  <div class="px-6 py-4">
    <div class="font-bold text-xl mb-2">{{ data.name }}</div>
    <p class="text-gray-700 text-base">
      {{ data.description }}
    </p>
  </div>
</div>
</template>
