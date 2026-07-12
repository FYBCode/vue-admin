<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <aside class="sidebar">
    <div class="logo">
      Vue Admin
    </div>

    <el-menu
      router
      :default-active="route.path"
      class="sidebar-menu"
      background-color="#111827"
      text-color="#cbd5e1"
      active-text-color="#ffffff"
    >
      <el-menu-item index="/home">
        <span>首页</span>
      </el-menu-item>
      <el-menu-item index="/user">
        <span>用户管理</span>
      </el-menu-item>
    </el-menu>
  </aside>
</template>

<style scoped>
.sidebar {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #111827;
  color: #ffffff;
}

.logo {
  height: 72px;
  display: flex;
  align-items: center;
  padding: 0 22px;
  border-bottom: 1px solid rgb(255 255 255 / 8%);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0;
}

.sidebar-menu {
  flex: 1;
  border-right: 0;
  padding: 12px;
}

:deep(.el-menu-item) {
  height: 44px;
  margin-bottom: 6px;
  border-radius: 8px;
  color: #cbd5e1;
}

:deep(.el-menu-item:hover) {
  background-color: rgb(255 255 255 / 8%);
}

:deep(.el-menu-item.is-active) {
  background-color: #2563eb;
}

@media (max-width: 768px) {
  .sidebar {
    min-height: auto;
  }

  .logo {
    height: 58px;
  }

  .sidebar-menu {
    display: flex;
    gap: 8px;
    overflow-x: auto;
  }

  :deep(.el-menu-item) {
    flex: 0 0 auto;
    margin-bottom: 0;
  }
}
</style>
