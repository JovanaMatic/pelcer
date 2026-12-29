<script setup lang="ts">
import type { Plant } from '../../../shared/types/plantData'

const plantData = [
  {
    id: 1,
    name: 'Monstera',
    description: '2 years old plant',
    image_path: '',
    email: 'test@test.com',
    sharing_option: 'exchange'
  },
  {
    id: 2,
    name: 'Monstera 2',
    description: '4 years old plant',
    image_path: '',
    email: 'test2@test.com',
    sharing_option: 'exchange'
  },
  {
    id: 3,
    name: 'Monstera 3',
    description: '6 years old plant',
    image_path: '',
    email: 'test3@test.com',
    sharing_option: 'exchange'
  },
  {
    id: 4,
    name: 'Monstera 3',
    description: '6 years old plant',
    image_path: '',
    email: 'test3@test.com',
    sharing_option: 'exchange'
  }
] satisfies Plant[]
</script>
<template>
  <div class="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 pt-10 sm:grid-cols-2 lg:grid-cols-3">
    <PlantList :plant-data="plantData" />
  </div>
</template>
