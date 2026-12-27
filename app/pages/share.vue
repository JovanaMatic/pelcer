<script lang="ts"></script>
<template>
  <div class="flex justify-center pt-10">
  <form class="flex w-full max-w-lg flex-col gap-6 px-4 py-10 border-2 border-black bg-white shadow-[4px_4px_0_0_#000]">
    <div>
      <label for="dropzone-file" class="flex flex-col items-center justify-center h-64 bg-neutral-secondary-medium border border-dashed border-default-strong rounded-base cursor-pointer hover:bg-neutral-tertiary-medium">
          <div class="flex flex-col items-center justify-center text-body pt-5 pb-6">
              <svg class="w-8 h-8 mb-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h3a3 3 0 0 0 0-6h-.025a5.56 5.56 0 0 0 .025-.5A5.5 5.5 0 0 0 7.207 9.021C7.137 9.017 7.071 9 7 9a4 4 0 1 0 0 8h2.167M12 19v-9m0 0-2 2m2-2 2 2"/></svg>
              <p class="mb-2 text-sm"><span class="font-semibold">Click to upload</span> or drag and drop</p>
              <p class="text-xs">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
          </div>
          <input id="dropzone-file" type="file" class="hidden" />
      </label>
    </div>

    <div>
      <label for="message" class="block mb-2.5 text-sm font-medium text-heading">Your message</label>
      <textarea id="message" rows="4" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full p-3.5 shadow-xs placeholder:text-body" placeholder="Write short description of your plant..."></textarea>
    </div>

    <div>
        <label for="email" class="block mb-2.5 text-sm font-medium text-heading">Email address</label>
        <input type="email" id="email" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="john.doe@company.com" required />
    </div>
  </form>
  </div>
</template>
