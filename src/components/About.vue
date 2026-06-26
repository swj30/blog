<script setup>
import skills from '../data/skills.js'

/**
 * 关于我区块：详细介绍 + 技能列表
 */
defineProps({
  description: {
    type: String,
    default:
      '我是一名前端开发者，专注于使用 Vue 生态系统构建现代化的 Web 应用。喜欢将设计稿转化为流畅、可访问的用户界面，并持续关注性能与用户体验。',
  },
})
</script>

<template>
  <section id="about" class="py-20 px-4 sm:px-6 bg-white">
    <div class="max-w-5xl mx-auto">
      <div
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :visible="{ opacity: 1, y: 0, transition: { duration: 500 } }"
        :visibleOnce="true"
      >
        <h2 class="text-3xl font-bold text-slate-900 mb-2">关于我</h2>
        <div class="w-16 h-1 bg-gradient-accent rounded-full mb-8" />
        <p class="text-slate-600 leading-relaxed max-w-3xl mb-12">{{ description }}</p>
      </div>

      <div
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :visible="{ opacity: 1, y: 0, transition: { duration: 500, delay: 150 } }"
        :visibleOnce="true"
      >
        <h3 class="text-xl font-semibold text-slate-800 mb-6">技能</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div
            v-for="skill in skills"
            :key="skill.name"
            class="bg-slate-50 rounded-lg p-4"
          >
            <div class="flex justify-between mb-2">
              <span class="font-medium text-slate-700">{{ skill.name }}</span>
              <span class="text-sm text-slate-500">{{ skill.level }}%</span>
            </div>
            <div class="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                class="h-full bg-gradient-accent rounded-full transition-all duration-700"
                :style="{ width: `${skill.level}%` }"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
