<script setup lang="ts">
const isOpen = defineModel({ type: Boolean, default: false })

defineProps({
  title: { type: String, default: '' }
})

const dialogRef = ref<HTMLDialogElement | null>(null)

watch(isOpen, (open) => {
  if (!dialogRef.value) return

  if (open && !dialogRef.value.open) {
    dialogRef.value?.showModal()
  } else if (!open && dialogRef.value.open) {
    dialogRef.value?.close()
  }
}, { flush: 'post' })

function onBackdropClick(event: Event) {
  if (event.target === dialogRef.value) {
    isOpen.value = false
  }
}
</script>
<template>
  <dialog
  ref="dialogRef"
  class="m-auto w-[90%] max-w-[500px] border-none bg-white p-0 shadow-[8px_8px_0_0_#000] backdrop:bg-black/50 backdrop:backdrop-blur-[2px]"
  @close="isOpen = false"
  @click="onBackdropClick"
  >
    <div class="p-6">
      <header class="mb-4 flex items-center justify-between border-b-2 border-black pb-4">
        <slot name="header">
          <h3>{{ title }}</h3>
        </slot>
        <button
          type="button"
          class="border-2 border-black bg-pink-600 px-3 text-xl leading-none text-white shadow-[4px_4px_0_0_#000] transition hover:bg-pink-700"
          aria-label="Close"
          @click="isOpen = false"
        >&times;</button>
      </header>

      <main>
        <slot />
      </main>

      <footer v-if="$slots.footer" class="mt-6 flex justify-end gap-2">
        <slot name="footer" />
      </footer>
    </div>
  </dialog>
</template>