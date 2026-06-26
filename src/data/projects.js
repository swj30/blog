/**
 * 项目展示数据
 * 可在组件或 composable 中直接导入使用
 */
export default [
  {
    id: 'portfolio',
    name: '个人作品集',
    description: '使用 Vue 3 + Tailwind CSS 构建的响应式个人作品集网站。',
    image: 'https://picsum.photos/seed/portfolio/800/450',
    techStack: ['Vue 3', 'Vite', 'Tailwind CSS', 'Pinia'],
    links: {
      demo: '#',
      github: 'https://github.com',
    },
  },
  {
    id: 'task-app',
    name: '任务管理应用',
    description: '轻量级待办事项管理工具，支持分类、筛选与本地持久化。',
    image: 'https://picsum.photos/seed/taskapp/800/450',
    techStack: ['Vue 3', 'JavaScript', 'LocalStorage'],
    links: {
      demo: '#',
      github: 'https://github.com',
    },
  },
  {
    id: 'weather-dashboard',
    name: '天气仪表盘',
    description: '实时天气查询与可视化展示，支持多城市切换。',
    image: 'https://picsum.photos/seed/weather/800/450',
    techStack: ['Vue 3', 'Chart.js', 'REST API'],
    links: {
      demo: '#',
      github: 'https://github.com',
    },
  },
]
