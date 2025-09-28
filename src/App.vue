<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'

const route = useRoute()
const activeMenu = computed(() => route.path)
</script>

<template>
  <el-container direction="vertical" class="app-layout">
    <el-header class="app-header">
      <div class="branding">
        <img alt="Vue logo" src="@/assets/logo.svg" class="logo" />
        <span class="title">Vue3 Init</span>
      </div>
      <el-menu :default-active="activeMenu" class="main-menu" mode="horizontal" router>
        <el-menu-item index="/">首页</el-menu-item>
        <el-menu-item index="/about">关于</el-menu-item>
      </el-menu>
    </el-header>
    <el-main class="app-main">
      <div class="page-container">
        <RouterView />
      </div>
    </el-main>
  </el-container>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
  background-color: var(--vt-c-white-soft);
}

.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #42b883, #35495e);
  color: white;
}

.branding {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.logo {
  width: 40px;
  height: 40px;
}

.title {
  font-size: 1.5rem;
  font-weight: 600;
}

.main-menu {
  flex: 1;
  justify-content: flex-end;
  background-color: transparent;
  border-bottom: none;
}

.app-main {
  flex: 1;
  padding: 2rem 0 3rem;
}

.page-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}
</style>
