<script setup lang="ts">
const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/plants', label: 'Plants' },
  { to: '/share', label: 'Share' },
  { to: '/privacy', label: 'Privacy' },
]
const footerLinksClass = 'font-bold text-lime-400 transition hover:text-lime-400/75'
// Default: let Google center by the visitor's IP; overridden once we get GPS coords.
const mapSrc = ref('https://www.google.com/maps?q=plant+nurseries&z=13&output=embed')

// Geolocation only exists in the browser — run after mount, not during SSR.
const handleMap = () => {
  if (!('geolocation' in navigator)) {
    console.error('Geolocation is not supported by this browser.')
    return
  }
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      mapSrc.value = `https://www.google.com/maps?q=plant+nurseries+near+${coords.latitude},${coords.longitude}&z=13&output=embed`
    },
    (error) => {
      console.error('Error getting location:', error.message)
    },
    {
      enableHighAccuracy: true, // Uses GPS if available, otherwise Wi-Fi/IP
      timeout: 5000,            // Max wait time in milliseconds
      maximumAge: 0             // Do not use a cached position
    }
  )
}
</script>
<template>
  <div class="flex flex-col mt-20">
    <div class="h-24 bg-[url(/images/pixil-frame-77.svg)] bg-repeat-x bg-top [background-size:128px_auto] [image-rendering:pixelated]"></div>
    <div class="bg-black">
      <div class="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div class="flex flex-col gap-10 md:flex-row md:justify-between">
          <div>
            <h3 class="mb-4 inline-block border-b-2 border-lime-400 pb-3 text-2xl text-lime-400">Quick links</h3>
            <nav aria-label="Footer">
              <ul class="flex flex-col gap-2">
                <li v-for="link in footerLinks" :key="link.to">
                  <NuxtLink :class="footerLinksClass" :to="link.to">{{ link.label }}</NuxtLink>
                </li>
              </ul>
            </nav>
          </div>
          <div class="map">
            <button type="button" class="block border-2 border-black bg-pink-600 px-5 py-2.5 text-sm font-medium text-white shadow-[4px_4px_0_0_#000] transition hover:bg-lime-700 cursor-pointer mb-4 shadow-[4px_4px_0_0_#a3e635]" @click="handleMap">Click to find a plant nursery near you:</button>
            <div class="shadow-[8px_8px_0_0_#a3e635]">
              <iframe :src="mapSrc" class="h-56 w-full max-w-xl border-0" allowfullscreen="false" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
            </div>
          </div>
        </div>
        <div>
          <div class="flex items-center justify-center mt-8">
              <div class="flex justify-center gap-8">
                <NuxtLink to="#" class="text-body hover:text-heading text-lime-400">
                    <svg class="w-8 h-8" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M13.135 6H15V3h-1.865a4.147 4.147 0 0 0-4.142 4.142V9H7v3h2v9.938h3V12h2.021l.592-3H12V6.591A.6.6 0 0 1 12.592 6h.543Z" clip-rule="evenodd"/></svg>
                    <span class="sr-only">Facebook page</span>
                </NuxtLink>
                <NuxtLink to="#" class="text-body hover:text-heading text-lime-400">
                    <svg class="w-8 h-8" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M18.942 5.556a16.3 16.3 0 0 0-4.126-1.3 12.04 12.04 0 0 0-.529 1.1 15.175 15.175 0 0 0-4.573 0 11.586 11.586 0 0 0-.535-1.1 16.274 16.274 0 0 0-4.129 1.3 17.392 17.392 0 0 0-2.868 11.662 15.785 15.785 0 0 0 4.963 2.521c.41-.564.773-1.16 1.084-1.785a10.638 10.638 0 0 1-1.706-.83c.143-.106.283-.217.418-.331a11.664 11.664 0 0 0 10.118 0c.137.114.277.225.418.331-.544.328-1.116.606-1.71.832a12.58 12.58 0 0 0 1.084 1.785 16.46 16.46 0 0 0 5.064-2.595 17.286 17.286 0 0 0-2.973-11.59ZM8.678 14.813a1.94 1.94 0 0 1-1.8-2.045 1.93 1.93 0 0 1 1.8-2.047 1.918 1.918 0 0 1 1.8 2.047 1.929 1.929 0 0 1-1.8 2.045Zm6.644 0a1.94 1.94 0 0 1-1.8-2.045 1.93 1.93 0 0 1 1.8-2.047 1.919 1.919 0 0 1 1.8 2.047 1.93 1.93 0 0 1-1.8 2.045Z"/></svg>
                    <span class="sr-only">Discord community</span>
                </NuxtLink>
                <NuxtLink to="#" class="text-body hover:text-heading text-lime-400">
                <svg class="w-8 h-8" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M13.795 10.533 20.68 2h-3.073l-5.255 6.517L7.69 2H1l7.806 10.91L1.47 22h3.074l5.705-7.07L15.31 22H22l-8.205-11.467Zm-2.38 2.95L9.97 11.464 4.36 3.627h2.31l4.528 6.317 1.443 2.02 6.018 8.409h-2.31l-4.934-6.89Z"/></svg>
                <span class="sr-only">Twitter page</span>
                </NuxtLink>
                <a href="#" class="text-body hover:text-heading text-lime-400">
                    <svg class="w-8 h-8" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12.006 2a9.847 9.847 0 0 0-6.484 2.44 10.32 10.32 0 0 0-3.393 6.17 10.48 10.48 0 0 0 1.317 6.955 10.045 10.045 0 0 0 5.4 4.418c.504.095.683-.223.683-.494 0-.245-.01-1.052-.014-1.908-2.78.62-3.366-1.21-3.366-1.21a2.711 2.711 0 0 0-1.11-1.5c-.907-.637.07-.621.07-.621.317.044.62.163.885.346.266.183.487.426.647.71.135.253.318.476.538.655a2.079 2.079 0 0 0 2.37.196c.045-.52.27-1.006.635-1.37-2.219-.259-4.554-1.138-4.554-5.07a4.022 4.022 0 0 1 1.031-2.75 3.77 3.77 0 0 1 .096-2.713s.839-.275 2.749 1.05a9.26 9.26 0 0 1 5.004 0c1.906-1.325 2.74-1.05 2.74-1.05.37.858.406 1.828.101 2.713a4.017 4.017 0 0 1 1.029 2.75c0 3.939-2.339 4.805-4.564 5.058a2.471 2.471 0 0 1 .679 1.897c0 1.372-.012 2.477-.012 2.814 0 .272.18.592.687.492a10.05 10.05 0 0 0 5.388-4.421 10.473 10.473 0 0 0 1.313-6.948 10.32 10.32 0 0 0-3.39-6.165A9.847 9.847 0 0 0 12.007 2Z" clip-rule="evenodd"/></svg>
                    <span class="sr-only">GitHub account</span>
                </a>
              </div>
          </div>
        </div>
        <div>
          <hr class="my-6 border-default sm:mx-auto lg:my-4" />
          <span class="block text-sm text-body sm:text-center text-lime-400">© {{ getCurrentYear()}} <a href="https://github.com/JovanaMatic" class="hover:underline">JovanaMatic</a>. All Rights Reserved.</span>
        </div>
      </div>
    </div>
  </div>
</template>