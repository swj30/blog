<script setup>
/**
 * Hero 区块：大标题 + 简介 + 头像
 * 浅色主题，渐变色作为视觉强调
 */
defineProps({
  name: {
    type: String,
    default: 'song',
  },
  title: {
    type: String,
    default: '前端开发者',
  },
  bio: {
    type: String,
    default: '热爱构建简洁、美观且高性能的 Web 应用。专注于 Vue 生态与现代前端工程化。',
  },
  avatar: {
    type: String,
    default: 'https://picsum.photos/seed/avatar/200/200',
  },
})
</script>

<template>
  <section
    id="hero"
    class="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-b from-slate-50 via-white to-indigo-50/30 pt-16 px-4 sm:px-6"
  >
    <!-- 背景装饰：柔和渐变光晕 -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gradient-to-br from-indigo-200/50 to-purple-200/50 blur-3xl"
    />
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-gradient-to-tr from-purple-200/40 to-pink-200/30 blur-3xl"
    />

    <div
      v-motion
      :initial="{ opacity: 0, y: 40 }"
      :enter="{ opacity: 1, y: 0, transition: { duration: 600 } }"
      class="relative z-10 mx-auto flex w-full max-w-5xl flex-col-reverse items-center gap-12 md:flex-row md:gap-16"
    >
      <!-- 文字区：大标题 + 简介 -->
      <div class="flex-1 text-center md:text-left">
        <p
          class="mb-3 inline-block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-sm font-semibold tracking-wide text-transparent sm:text-base"
        >
          你好，我是
        </p>

        <h1 class="mb-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          <span
            class="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent"
          >
            {{ name }}
          </span>
        </h1>

        <p class="mb-3 text-xl font-medium text-slate-700 sm:text-2xl">
          {{ title }}
        </p>

        <p class="mx-auto max-w-lg leading-relaxed text-slate-500 md:mx-0">
          {{ bio }}
        </p>

        <div class="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
          <a
            href="#projects"
            class="rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 font-medium text-white shadow-lg shadow-indigo-200/60 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-indigo-300/50"
          >
            查看项目
          </a>
          <a
            href="#contact"
            class="rounded-full border border-slate-200 bg-white/80 px-6 py-3 font-medium text-slate-700 backdrop-blur-sm transition-all duration-300 hover:border-indigo-300 hover:text-indigo-600"
          >
            联系我
          </a>
        </div>
      </div>

      <!-- 头像区：渐变边框 + 光晕 -->
      <div class="shrink-0">
        <div class="relative">
          <div
            aria-hidden="true"
            class="absolute inset-0 scale-110 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 opacity-30 blur-2xl"
          />
          <div
            class="relative rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-400 p-1 shadow-xl shadow-indigo-200/50"
          >
            <img
              :src="avatar"
              :alt="`${name} 头像`"
              loading="lazy"
              class="h-40 w-40 rounded-full border-4 border-white object-cover sm:h-48 sm:w-48"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
