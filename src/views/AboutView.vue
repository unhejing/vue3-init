<template>
  <div class="about-page">
    <el-card class="intro-card" shadow="hover">
      <h2>关于项目</h2>
      <p>
        Vue3 Init 旨在提供一个开箱即用的前端工程化基础模版，整合 Vue Router、TypeScript 和 Element
        Plus，帮助团队快速启动面向 PC 端的企业级应用。
      </p>
      <p>
        你可以基于此模版继续扩展状态管理、国际化、自动化测试等能力，同时保持统一的工程规范与代码风格。
      </p>
    </el-card>

    <el-card shadow="never">
      <template #header>
        <div class="card-header">项目特性</div>
      </template>
      <el-descriptions :column="3" border>
        <el-descriptions-item label="框架">Vue 3 + TypeScript</el-descriptions-item>
        <el-descriptions-item label="UI 组件">Element Plus</el-descriptions-item>
        <el-descriptions-item label="构建工具">Vite 7</el-descriptions-item>
        <el-descriptions-item label="代码规范">ESLint + Prettier</el-descriptions-item>
        <el-descriptions-item label="路由方案">Vue Router 4</el-descriptions-item>
        <el-descriptions-item label="脚手架命令">npm create vue@latest</el-descriptions-item>
      </el-descriptions>
    </el-card>
  </div>
</template>

<style scoped>
.about-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.intro-card h2 {
  font-size: 28px;
  margin-bottom: 12px;
}

.intro-card p + p {
  margin-top: 12px;
}

.card-header {
  font-weight: 600;
}
</style>
