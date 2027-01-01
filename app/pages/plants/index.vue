<script setup lang="ts">
import { plantData } from '../../../shared/data/plants'

</script>
<template>
  <div class="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 pt-10 sm:grid-cols-2 lg:grid-cols-3">
    <PlantList :plant-data="plantData" />
  </div>
</template>
