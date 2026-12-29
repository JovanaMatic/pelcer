<script setup lang="ts">
import type { plantData } from '../../shared/types/plantData'

const props = defineProps<{
  plantData: plantData[]
}>()
</script>
<template>
  <PlantCard v-for="plant in plantData" :key="plant.id" :data="plant" />
</template>