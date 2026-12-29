<script setup lang="ts">
import type { Plant } from '../../shared/types/plantData'

const props = defineProps<{
  plantData: Plant[]
}>()
</script>
<template>
  <PlantCard v-for="plant in plantData" :key="plant.id" :data="plant" />
</template>