<script setup lang="ts">
import type { SharingOption } from '../../shared/types/plantData'

const plantName = ref('')
const plantDescription = ref('')
const email = ref('')
const sharingOption = ref<SharingOption>('exchange')
const location = ref('')
const imageFile = ref<File | null>(null)
const imagePreview = ref('')
const imageError = ref('')
const MAX_SIZE = 5 * 1024 * 1024
const ALLOWED = [
    'image/png',
    'image/jpeg',
    'image/gif',
    'image/webp'
]

const submitModal = ref(false)
const submitForm = ref(false)

const errors = computed(() => ({
    plantName: plantName.value.trim() ? '' : 'Please enter a plant name',
    description: plantDescription.value.trim() ? '' : 'Please enter plant description',
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())
  ? ''
  : 'Please enter a valid email address',
    location:location.value.trim() ? '' : 'Please enter city or area',
    image: imageFile.value ? null : 'Please upload a plant image'

}))

const isFormValid = computed(() => {
    return Object.values(errors.value).every(error => !error)
})

const handleSubmit = () => {
    submitForm.value = true

    if (!isFormValid.value) return

    submitModal.value = true
}

const onFileChange = (e: Event) => {
    const input = e.target as HTMLInputElement
    const file = input.files?.[0]
    input.value = '' // allow re-picking the same file next time

    if (!file) return

    if (imagePreview.value) {
        URL.revokeObjectURL(imagePreview.value)
        imagePreview.value = ''
    }

    if (!ALLOWED.includes(file.type)) {
        imageError.value = 'File type not supported'
        imageFile.value = null
        return
    }

    if (file.size > MAX_SIZE) {
        imageError.value = 'Image must be under 5 MB'
        imageFile.value = null
        return
    }
    imageError.value = ''
    imageFile.value = file
    imagePreview.value = URL.createObjectURL(file)
}

onUnmounted(() => {
    URL.revokeObjectURL(imagePreview.value)
})
</script>
<template>
  <PlantDialog v-model="submitModal" title="Successful submit">
    <p>You have successfully added plant</p>
    <template #footer>
      <button @click="submitModal = false" class="font-bold text-xl">Ok</button>
    </template>
  </PlantDialog>
  <div class="flex justify-center px-4 pt-10 sm:px-6 lg:px-8">
  <form novalidate class="flex w-full max-w-lg flex-col gap-6 px-4 py-10 border-2 border-black bg-white shadow-[4px_4px_0_0_#000]" @submit.prevent="handleSubmit">
    <div>
      <label for="dropzone-file" class="flex flex-col items-center justify-center h-64 bg-neutral-secondary-medium border border-dashed border-default-strong rounded-base cursor-pointer hover:bg-neutral-tertiary-medium">
          <div v-if="!imagePreview" class="flex flex-col items-center justify-center text-body pt-5 pb-6">
              <svg class="w-8 h-8 mb-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h3a3 3 0 0 0 0-6h-.025a5.56 5.56 0 0 0 .025-.5A5.5 5.5 0 0 0 7.207 9.021C7.137 9.017 7.071 9 7 9a4 4 0 1 0 0 8h2.167M12 19v-9m0 0-2 2m2-2 2 2"/></svg>
              <p class="mb-2 text-sm"><span class="font-semibold">Click to upload</span> or drag and drop</p>
              <p class="text-xs">PNG, JPG, GIF or WebP </p>
          </div>
          <img v-else :src="imagePreview" alt="preview image" class="h-full object-contain" />
          <input
            id="dropzone-file"
            type="file"
            class="hidden"
            :class="submitForm && (imageError || errors.image)
                ? 'border-red-600'
                : 'border-black'"
            @change="onFileChange"
            accept="image/png,image/jpeg,image/gif,image/webp"
            :aria-invalid="submitForm && !!imageError"
            aria-describedby="image-error"
        />
      </label>
      <label v-if="imageFile" for="dropzone-file" class="mt-3 inline-block cursor-pointer border-2 border-black bg-pink-600 px-4 py-2 text-sm font-medium text-white shadow-[4px_4px_0_0_#000]" accept="image/png,image/jpeg,image/gif">Upload another image</label>
      <p v-if="submitForm && (imageError || errors.image)"
            id="image-error"
            class="mt-1 text-sm text-red-600"
            >
            {{ imageError || errors.image }}
      </p>
    </div>

    <div>
        <label for="plant-name" class="block mb-2.5 text-sm font-medium text-heading">Plant name</label>
        <input
            type="text"
            id="plant-name"
            v-model="plantName"
            class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            :class="submitForm && errors.plantName
                ? 'border-red-600'
                : 'border-black'"
            placeholder="Plant name"
            :aria-invalid="submitForm && !!errors.plantName"
            aria-describedby="plant-name-error"
            required
        />
        <p
            v-if="submitForm && errors.plantName"
            id="plant-name-error"
            class="mt-1 text-sm text-red-600"
            >
            {{ errors.plantName }}
        </p>
    </div>

    <div>
      <label for="message" class="block mb-2.5 text-sm font-medium text-heading">Your message</label>
      <textarea
        id="message"
        rows="4"
        v-model="plantDescription"
        maxlength="200"
        class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full p-3.5 shadow-xs placeholder:text-body"
        :class="submitForm && errors.description
                ? 'border-red-600'
                : 'border-black'"
        placeholder="Write short description of your plant..."
        :aria-invalid="submitForm && !!errors.description"
        aria-describedby="description-error"
      ></textarea>
    <p
        v-if="submitForm && errors.description"
        id="description-error"
        class="mt-1 text-sm text-red-600"
        >
        {{ errors.description }}
    </p>
      <span class="text-sm">{{ plantDescription.length }}/200</span>
    </div>

    <div>
        <label for="plant-location" class="block mb-2.5 text-sm font-medium text-heading">Location</label>
        <input
            type="text"
            id="plant-location"
            v-model="location"
            class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            :class="submitForm && errors.location
                ? 'border-red-600'
                : 'border-black'"
            placeholder="Your city or area"
            required
            :aria-invalid="submitForm && !!errors.location"
            aria-describedby="location-error"
        />
        <p
            v-if="submitForm && errors.location"
            id="location-error"
            class="mt-1 text-sm text-red-600"
            >
            {{ errors.location }}
        </p>
    </div>

    <div>
        <label for="email" class="block mb-2.5 text-sm font-medium text-heading">Email address</label>
        <input
            type="email"
            id="email"
            v-model="email"
            class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            :class="submitForm && errors.email
                ? 'border-red-600'
                : 'border-black'"
            placeholder="john.doe@company.com"
            required
            :aria-invalid="submitForm && !!errors.email"
            aria-describedby="email-error"
        />
        <p
            v-if="submitForm && errors.email"
            id="email-error"
            class="mt-1 text-sm text-red-600"
            >
            {{ errors.email }}
        </p>
    </div>

    <div>
      <label for="sharing" class="block mb-2.5 text-sm font-medium text-heading">Sharing option</label>
      <ul class="items-center w-full text-sm font-medium text-heading bg-neutral-primary-soft border border-default rounded-lg sm:flex">
          <li class="w-full border-b border-default sm:border-b-0 sm:border-r sm:last:border-r-0">
              <div class="flex items-center ps-3">
                  <input id="horizontal-list-radio-license" type="radio" value="exchange" v-model="sharingOption" name="list-radio" class="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:bg-black checked:border-black focus:ring-4 focus:ring-brand-medium focus:outline-none border-2 border-black appearance-none">
                  <label for="horizontal-list-radio-license" class="w-full py-3 select-none ms-2 text-sm font-medium text-heading">Exchange </label>
              </div>
          </li>
          <li class="w-full border-b border-default sm:border-b-0 sm:border-r sm:last:border-r-0">
              <div class="flex items-center ps-3">
                  <input id="horizontal-list-radio-id" type="radio" value="adoption" v-model="sharingOption" name="list-radio" class="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:bg-black checked:border-black focus:ring-4 focus:ring-brand-medium focus:outline-none border-2 border-black appearance-none">
                  <label for="horizontal-list-radio-id" class="w-full py-3 select-none ms-2 text-sm font-medium text-heading">Adoption</label>
              </div>
          </li>
          <li class="w-full border-b border-default sm:border-b-0 sm:border-r sm:last:border-r-0">
              <div class="flex items-center ps-3">
                  <input id="horizontal-list-radio-military" type="radio" value="giveaway" v-model="sharingOption" name="list-radio" class="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:bg-black checked:border-black focus:ring-4 focus:ring-brand-medium focus:outline-none border-2 border-black appearance-none">
                  <label for="horizontal-list-radio-military" class="w-full py-3 select-none ms-2 text-sm font-medium text-heading">Giveaway</label>
              </div>
          </li>
      </ul>
    </div>
    <button type="submit" class="self-end border-2 border-black bg-pink-600 px-5 py-2.5 text-sm font-medium text-white shadow-[4px_4px_0_0_#000] transition hover:bg-pink-700">
        Submit
    </button>
  </form>
  </div>
</template>