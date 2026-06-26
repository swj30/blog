import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import projectsData from '../data/projects.js'

/**
 * 项目数据 Pinia Store
 * 封装项目列表的读取与查询逻辑
 */
export const useProjectsStore = defineStore('projects', () => {
  const projects = ref([...projectsData])

  const projectCount = computed(() => projects.value.length)

  function getProjectById(id) {
    return projects.value.find((p) => p.id === id)
  }

  return { projects, projectCount, getProjectById }
})
