import { computed } from 'vue'
import { useProjectsStore } from '../store/projects.js'

/**
 * 项目数据 composable
 * 在组件中统一访问项目列表与详情
 */
export function useProjects() {
  const store = useProjectsStore()

  const projects = computed(() => store.projects)
  const projectCount = computed(() => store.projectCount)

  function getProjectById(id) {
    return store.getProjectById(id)
  }

  return { projects, projectCount, getProjectById }
}
