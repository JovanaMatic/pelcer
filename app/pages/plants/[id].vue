<script setup lang="ts">
import type { Plant } from '../../../shared/types/plantData'

const route = useRoute()
const plantId = route.params.id
const data = {
    id: 1,
    name: 'Monstera',
    description: '2 years old plant',
    image_path: '',
    email: 'test@test.com',
    sharing_option: 'exchange'
  } as Plant

</script>
<template>
  <div class="mx-auto max-w-sm px-4 pt-10">
    <PlantCard :data="data"/>
  </div>
</template>
