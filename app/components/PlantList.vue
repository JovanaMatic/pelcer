<script setup lang="ts">
import type { Plant } from '../../shared/types/plantData'

const props = defineProps<{
  plantData: Plant[]
}>()
</script>
<template>
  <NuxtLink v-for="plant in plantData" :key="plant.id" :to="`/plants/${plant.id}`">
    <PlantCard :data="plant" />
  </NuxtLink>
</template>