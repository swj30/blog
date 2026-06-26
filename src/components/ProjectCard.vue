<script setup>
/**
 * 单个项目卡片（可复用）
 * 包含：截图、标题、描述、技术栈标签
 */
defineProps({
  project: {
    type: Object,
    required: true,
  },
})

defineEmits(['click'])
</script>

<template>
  <article
    class="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-100/50"
    @click="$emit('click', project.id)"
  >
    <!-- 项目截图 -->
    <div class="relative aspect-video overflow-hidden bg-slate-100">
      <img
        :src="project.image"
        :alt="`${project.name} 截图`"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        class="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
    </div>

    <!-- 卡片内容 -->
    <div class="flex flex-1 flex-col p-5">
      <!-- 标题 -->
      <h3
        class="mb-2 text-lg font-semibold text-slate-900 transition-colors duration-300 group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-purple-600 group-hover:bg-clip-text group-hover:text-transparent"
      >
        {{ project.name }}
      </h3>

      <!-- 描述 -->
      <p class="mb-4 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-500">
        {{ project.description }}
      </p>

      <!-- 技术栈标签 -->
      <div class="flex flex-wrap gap-2">
        <span
          v-for="tech in project.techStack"
          :key="tech"
          class="rounded-full border border-indigo-100 bg-gradient-to-r from-indigo-50 to-purple-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700"
        >
          {{ tech }}
        </span>
      </div>
    </div>
  </article>
</template>
