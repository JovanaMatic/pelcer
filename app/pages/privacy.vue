<script setup lang="ts">
</script>
<template>
  <div class="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
    <article class="border border-gray-300 bg-white p-8 font-['Martian_Mono'] text-gray-700 shadow-sm sm:p-12">
      <header class="mb-10 border-b border-gray-200 pb-6">
        <h1 class="text-3xl font-bold text-gray-900">Privacy Policy</h1>
        <p class="mt-2 text-sm text-gray-500">Last updated: {{ formatDate() }}</p>
      </header>

      <section class="mb-10">
        <h2 class="mb-2 text-xs font-bold uppercase tracking-widest text-gray-400">01 / Introduction</h2>
        <h3 class="mb-3 text-xl font-semibold text-gray-900">Welcome to Pelcer!</h3>
        <p class="mb-4 leading-relaxed">Pelcer is a community platform where plant lovers can share plants, exchange cuttings, and find new homes for plants.</p>
        <p class="leading-relaxed">Your privacy matters to us. This Privacy Policy explains what information we collect, how we use it, and how it is handled when you use our website.</p>
      </section>

      <section class="mb-10">
        <h2 class="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">02 / Information We Collect</h2>
        <p class="mb-4 leading-relaxed">When you submit a plant listing, we may collect:</p>
        <ul class="mb-4 list-disc space-y-2 pl-6 leading-relaxed marker:text-gray-400">
          <li>Plant information: Plant name, description, sharing option, and photos.</li>
          <li>Contact information: Your email address so interested visitors can contact you.</li>
          <li>Location information: Your general location, such as your city or area, to help people discover nearby plants.</li>
        </ul>
        <p class="mb-4 leading-relaxed">We only ask for information that is relevant to the plant-sharing experience.</p>
        <p class="leading-relaxed">Please do not include your full home address or other sensitive personal information in public listing descriptions.</p>
      </section>

      <section class="mb-10">
        <h2 class="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">03 / How We Use Your Information</h2>
        <p class="mb-4 leading-relaxed">Information submitted through Pelcer may be used to:</p>
        <ul class="mb-4 list-disc space-y-2 pl-6 leading-relaxed marker:text-gray-400">
          <li>Display plant listings on the website.</li>
          <li>Help visitors discover plants available nearby.</li>
          <li>Allow interested people to contact plant owners.</li>
          <li>Review and moderate submissions.</li>
          <li>Prevent spam and misuse of the platform.</li>
        </ul>
        <p class="leading-relaxed">We do not intend to sell your personal information.</p>
      </section>

      <section class="mb-10">
        <h2 class="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">04 / What Other Visitors Can See</h2>
        <p class="mb-4 leading-relaxed">Plant information and photos submitted for publication may be visible to other visitors.</p>
        <p class="mb-4 leading-relaxed">Your email address is intended for contact purposes and should not be displayed publicly.</p>
        <!-- [Explain the actual contact method once implemented.] -->
        <p class="leading-relaxed">Please remember that information you include in publicly visible descriptions or photos may be seen or copied by others.</p>
      </section>

      <section class="mb-10">
        <h2 class="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">05 / Third-Party Services</h2>
        <p class="mb-4 leading-relaxed">Pelcer may use third-party services to operate the website, such as:</p>
        <ul class="mb-4 list-disc space-y-2 pl-6 leading-relaxed marker:text-gray-400">
          <li>Website hosting.</li>
          <li>Database and image storage.</li>
          <li>Map services.</li>
          <li>Spam prevention and security tools.</li>
        </ul>
        <p class="leading-relaxed">These services may process certain technical or personal information as part of providing their functionality.</p>
        <!-- [Add the names and relevant privacy-policy links of the services actually used.] -->
      </section>

      <section class="mb-10">
        <h2 class="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">06 / Data Storage and Deletion</h2>
        <p class="leading-relaxed">We keep submitted information only for as long as it is needed to operate the platform and fulfil its purposes, subject to applicable legal requirements.</p>
        <!-- [Your contact email]
        [Explain your actual deletion and retention process.] -->
      </section>

      <section class="mb-10">
        <h2 class="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">07 / Your Privacy Rights</h2>
        <p class="mb-4 leading-relaxed">Depending on the laws applicable to you, you may have rights to:</p>
        <ul class="mb-4 list-disc space-y-2 pl-6 leading-relaxed marker:text-gray-400">
          <li>Request access to your personal information.</li>
          <li>Ask for inaccurate information to be corrected.</li>
          <li>Request deletion of your information.</li>
          <li>Object to or restrict certain processing.</li>
          <li>Withdraw consent where processing relies on consent.</li>
        </ul>
        <p class="leading-relaxed">You can contact us using the email address above to make a privacy-related request.</p>
      </section>

      <section class="mb-10">
        <h2 class="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">08 / Changes to This Policy</h2>
        <p class="leading-relaxed">This Privacy Policy may be updated as Pelcer develops. Any changes will be published on this page with an updated revision date.</p>
      </section>

      <section>
        <h2 class="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">09 / Contact</h2>
        <p class="mb-4 leading-relaxed">Have a question about privacy or how your information is handled?</p>
        <p class="mb-4 leading-relaxed">Contact us at [Your contact email].</p>
        <p class="leading-relaxed">Thank you for helping make Pelcer a friendly place for plants and plant lovers!</p>
      </section>
      <div class="my-10">
        <NuxtLink class="border-2 px-3 py-2 mr-6 text-black font-bold transition hover:text-black/75 shadow-[4px_4px_0_0_#000]" to="/">Back to home</NuxtLink>
        <NuxtLink class="border-2 px-3 py-2 text-black font-bold transition hover:text-black/75 shadow-[4px_4px_0_0_#000]" to="/plants">See plants</NuxtLink>
      </div>
    </article>
  </div>
</template>
