<script setup>
import { ref } from 'vue'

/**
 * 顶部导航栏
 * 支持锚点平滑滚动到各区块
 */
const navItems = [
  { label: '首页', href: '#hero' },
  { label: '关于', href: '#about' },
  { label: '项目', href: '#projects' },
  { label: '联系', href: '#contact' },
]

const isMenuOpen = ref(false)

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}
</script>

<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
    <nav class="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
      <a href="#hero" class="text-lg font-semibold text-gradient">song</a>

      <!-- 桌面导航 -->
      <ul class="hidden md:flex items-center gap-8">
        <li v-for="item in navItems" :key="item.href">
          <a
            :href="item.href"
            class="text-slate-600 hover:text-indigo-600 transition-colors duration-300"
          >
            {{ item.label }}
          </a>
        </li>
      </ul>

      <!-- 移动端菜单按钮 -->
      <button
        class="md:hidden p-2 text-slate-600"
        aria-label="切换菜单"
        @click="toggleMenu"
      >
        <svg v-if="!isMenuOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </nav>

    <!-- 移动端下拉菜单 -->
    <ul
      v-if="isMenuOpen"
      class="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2"
    >
      <li v-for="item in navItems" :key="item.href">
        <a
          :href="item.href"
          class="block py-2 text-slate-600 hover:text-indigo-600 transition-colors"
          @click="closeMenu"
        >
          {{ item.label }}
        </a>
      </li>
    </ul>
  </header>
</template>
