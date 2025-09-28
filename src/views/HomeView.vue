<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const quickLinks = [
  { label: 'Vue 3 文档', href: 'https://cn.vuejs.org/' },
  { label: 'Element Plus 文档', href: 'https://element-plus.org/zh-CN/' },
  { label: 'Vite 文档', href: 'https://vitejs.dev/' },
]

const setupSteps = [
  {
    title: '启动开发服务器',
    content: '运行 npm run dev 并访问控制台中的本地地址即可预览项目。',
  },
  {
    title: '代码风格校验',
    content: '使用 npm run lint 保持代码风格一致，并在提交前运行 npm run format。',
  },
  {
    title: '构建生产包',
    content: '执行 npm run build 生成可部署的产物，配合 npm run preview 进行自测。',
  },
]

const goAbout = () => router.push('/about')
const openVueRepo = () => window.open('https://github.com/vuejs/vue', '_blank')
</script>

<template>
  <div class="home-page">
    <el-row :gutter="24" class="hero-row">
      <el-col :span="16">
        <el-card shadow="hover" class="hero-card">
          <h1>欢迎使用 Vue3 Init</h1>
          <p>
            这是一个已经集成 Vue Router、TypeScript、Element Plus 的基础工程模版，适合用于 PC
            端项目的快速起步。
          </p>
          <div class="hero-actions">
            <el-button type="primary" size="large" @click="goAbout"> 了解更多 </el-button>
            <el-button size="large" @click="openVueRepo"> Vue GitHub </el-button>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card class="quick-links" shadow="never">
          <h3>常用链接</h3>
          <ul>
            <li v-for="item in quickLinks" :key="item.href">
              <el-link :href="item.href" target="_blank" type="primary">{{ item.label }}</el-link>
            </li>
          </ul>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>开发流程</span>
        </div>
      </template>
      <el-steps :active="setupSteps.length" align-center finish-status="success">
        <el-step
          v-for="(step, index) in setupSteps"
          :key="step.title"
          :title="`${index + 1}. ${step.title}`"
        />
      </el-steps>
      <div class="step-details">
        <el-timeline>
          <el-timeline-item v-for="step in setupSteps" :key="step.title" type="primary">
            <h4>{{ step.title }}</h4>
            <p>{{ step.content }}</p>
          </el-timeline-item>
        </el-timeline>
      </div>
    </el-card>
  </div>
</template>

<style scoped>
.home-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.hero-row {
  align-items: stretch;
}

.hero-card h1 {
  font-size: 32px;
  margin-bottom: 12px;
}

.hero-card p {
  color: var(--color-text);
  margin-bottom: 20px;
  line-height: 1.8;
}

.hero-actions {
  display: flex;
  gap: 12px;
}

.quick-links h3 {
  margin-bottom: 12px;
}

.quick-links ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.card-header {
  font-weight: 600;
}

.step-details {
  margin-top: 24px;
}

@media (max-width: 1024px) {
  .hero-row {
    flex-direction: column;
  }

  .hero-actions {
    flex-direction: column;
  }
}
</style>
