<script setup>
/**
 * 联系方式区块
 */
defineProps({
  email: {
    type: String,
    default: 'hello@example.com',
  },
  github: {
    type: String,
    default: 'https://github.com',
  },
  social: {
    type: Array,
    default: () => [
      { name: 'Twitter', url: 'https://twitter.com', icon: '𝕏' },
      { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'in' },
    ],
  },
})
</script>

<template>
  <section id="contact" class="py-20 px-4 sm:px-6 bg-white">
    <div class="max-w-5xl mx-auto text-center">
      <div
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :visible="{ opacity: 1, y: 0, transition: { duration: 500 } }"
        :visibleOnce="true"
      >
        <h2 class="text-3xl font-bold text-slate-900 mb-2">联系方式</h2>
        <div class="w-16 h-1 bg-gradient-accent rounded-full mb-8 mx-auto" />
        <p class="text-slate-600 mb-10 max-w-xl mx-auto">
          欢迎通过以下方式与我取得联系，期待与您交流。
        </p>
      </div>

      <div
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :visible="{ opacity: 1, y: 0, transition: { duration: 500, delay: 150 } }"
        :visibleOnce="true"
        class="flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <a
          :href="`mailto:${email}`"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-accent text-white font-medium shadow-lg shadow-indigo-200 hover:shadow-xl hover:scale-105 transition-all duration-300"
        >
          {{ email }}
        </a>
        <a
          :href="github"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 text-slate-700 font-medium hover:border-indigo-400 hover:text-indigo-600 transition-colors duration-300"
        >
          GitHub
        </a>
      </div>

      <div
        v-if="social.length"
        class="mt-8 flex justify-center gap-4"
      >
        <a
          v-for="item in social"
          :key="item.name"
          :href="item.url"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="item.name"
          class="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-indigo-100 hover:text-indigo-600 transition-colors duration-300"
        >
          {{ item.icon }}
        </a>
      </div>
    </div>
  </section>
</template>
