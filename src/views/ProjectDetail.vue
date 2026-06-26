<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProjects } from '../composables/useProjects.js'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'

/**
 * 项目详情页
 */
const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

const router = useRouter()
const { getProjectById } = useProjects()

const project = computed(() => getProjectById(props.id))

function goBack() {
  router.push({ name: 'Home' })
}
</script>

<template>
  <div class="min-h-screen">
    <Header />

    <main class="pt-24 pb-16 px-4 sm:px-6">
      <div class="max-w-3xl mx-auto">
        <button
          class="mb-8 text-indigo-600 hover:underline flex items-center gap-1"
          @click="goBack"
        >
          ← 返回首页
        </button>

        <template v-if="project">
          <div
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 500 } }"
          >
            <div class="aspect-video rounded-xl overflow-hidden mb-8 bg-slate-100">
              <img
                :src="project.image"
                :alt="`${project.name} 截图`"
                loading="lazy"
                class="w-full h-full object-cover"
              />
            </div>
            <h1 class="text-3xl font-bold text-slate-900 mb-4">{{ project.name }}</h1>
            <p class="text-slate-600 leading-relaxed mb-6">{{ project.description }}</p>
            <div class="flex flex-wrap gap-2 mb-8">
              <span
                v-for="tech in project.techStack"
                :key="tech"
                class="px-3 py-1 text-sm font-medium bg-indigo-50 text-indigo-700 rounded-full"
              >
                {{ tech }}
              </span>
            </div>
            <div class="flex gap-4">
              <a
                v-if="project.links?.demo"
                :href="project.links.demo"
                target="_blank"
                rel="noopener noreferrer"
                class="px-6 py-3 rounded-full bg-gradient-accent text-white font-medium hover:shadow-lg transition-shadow"
              >
                在线预览
              </a>
              <a
                v-if="project.links?.github"
                :href="project.links.github"
                target="_blank"
                rel="noopener noreferrer"
                class="px-6 py-3 rounded-full border border-slate-300 text-slate-700 hover:border-indigo-400 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </template>

        <div v-else class="text-center py-20">
          <p class="text-slate-500 mb-4">未找到该项目</p>
          <button class="text-indigo-600 hover:underline" @click="goBack">
            返回首页
          </button>
        </div>
      </div>
    </main>

    <Footer />
  </div>
</template>
