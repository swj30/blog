<script setup>
/**
 * 页脚组件
 */
defineProps({
  name: {
    type: String,
    default: 'song',
  },
  year: {
    type: Number,
    default: () => new Date().getFullYear(),
  },
})
</script>

<template>
  <footer class="py-8 px-4 border-t border-slate-200 text-center text-slate-500 text-sm">
    <p>&copy; {{ year }} {{ name }}. All rights reserved.</p>
  </footer>
</template>
