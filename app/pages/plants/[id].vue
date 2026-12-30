<script setup lang="ts">
import type { Plant } from '../../../shared/types/plantData'
import { plantData } from '../../../shared/data/plants'

const route = useRoute()
const plantId = route.params.id
const data = computed(() => {
  return plantData.find(plant => plant.id === Number(plantId))
})

</script>
<template>
  <div class="mx-auto max-w-sm px-4 pt-10">
    <div v-if="data">
      <PlantCard :data="data"/>
    </div>
    <div v-else>
      No plant to show go back to <NuxtLink to="/plants" class="bg-white border px-6 shadow-[4px_4px_0_0_#000]">Plants</NuxtLink>
    </div>
  </div>
</template>
