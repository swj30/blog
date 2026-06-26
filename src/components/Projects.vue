<script setup>
import { useRouter } from 'vue-router'
import { useProjects } from '../composables/useProjects.js'
import ProjectCard from './ProjectCard.vue'

/**
 * 项目展示区块：项目卡片列表
 * 包含：截图、标题、描述、技术栈标签
 */
const router = useRouter()
const { projects } = useProjects()

function goToDetail(id) {
  router.push({ name: 'ProjectDetail', params: { id } })
}
</script>

<template>
  <section id="projects" class="relative overflow-hidden bg-white py-20 px-4 sm:px-6">
    <!-- 背景装饰 -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute top-0 right-0 h-64 w-64 rounded-full bg-gradient-to-bl from-indigo-100/60 to-transparent blur-3xl"
    />

    <div class="relative mx-auto max-w-5xl">
      <!-- 区块标题 -->
      <div
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :visible="{ opacity: 1, y: 0, transition: { duration: 500 } }"
        :visibleOnce="true"
        class="mb-10"
      >
        <h2 class="mb-2 text-3xl font-bold text-slate-900">项目展示</h2>
        <div class="mb-4 h-1 w-16 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600" />
        <p class="text-slate-500">以下是我近期参与的部分项目。</p>
      </div>

      <!-- 项目列表 -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="(project, index) in projects"
          :key="project.id"
          v-motion
          :initial="{ opacity: 0, y: 30 }"
          :visible="{ opacity: 1, y: 0, transition: { duration: 500, delay: index * 100 } }"
          :visibleOnce="true"
        >
          <ProjectCard :project="project" @click="goToDetail" />
        </div>
      </div>
    </div>
  </section>
</template>
