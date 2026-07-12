<script setup lang="ts">
const stats = [
  { label: '今日访问', value: '1,248' },
  { label: '新增用户', value: '86' },
  { label: '待办事项', value: '12' },
]
</script>

<template>
  <div class="home-page">
    <div class="page-title">
      <h1>首页</h1>
      <p>这里展示系统概览和常用数据。</p>
    </div>

    <div class="stats-grid">
      <div
        v-for="item in stats"
        :key="item.label"
        class="stat-card"
      >
        <span>{{ item.label }}</span>
        <strong>{{ item.value }}</strong>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-page {
  color: #111827;
}

.page-title h1 {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
}

.page-title p {
  margin: 8px 0 0;
  color: #6b7280;
  font-size: 14px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-top: 24px;
}

.stat-card {
  min-height: 112px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;
}

.stat-card span {
  color: #6b7280;
  font-size: 14px;
}

.stat-card strong {
  color: #111827;
  font-size: 28px;
  font-weight: 700;
}

@media (max-width: 900px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
