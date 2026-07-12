<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import Sidebar from '@/components/Sidebar.vue'

const router = useRouter()

const username = computed(() => {
  const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}')
  return userInfo?.username || 'Admin'
})

const handleLogout = () => {
  localStorage.removeItem('userInfo')
  router.push('/login')
}
</script>

<template>
  <div class="layout">
    <Sidebar class="layout-sidebar" />

    <div class="layout-main">
      <header class="layout-header">
        <div>
          <h2>后台管理</h2>
        </div>

        <el-dropdown
          class="header-dropdown"
          trigger="click"
        >
          <el-button text size="small">
            <span>{{ username }}</span>
          </el-button>

          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item @click="handleLogout">
                退出登录
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </header>

      <main class="layout-content">
        <section class="content-panel">
          <router-view />
        </section>
      </main>
    </div>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  background: #f3f6fb;
}

.layout-sidebar {
  flex: 0 0 220px;
}

.layout-main {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.layout-header {
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 28px;
  border-bottom: 1px solid #e5e7eb;
  background: #ffffff;
}

.layout-header h2 {
  margin: 0;
  color: #111827;
  font-size: 20px;
  font-weight: 600;
}

.layout-header p {
  margin: 4px 0 0;
  color: #6b7280;
  font-size: 13px;
}

.header-dropdown {
  display: flex;
}

.header-user {
  height: 36px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 14px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  color: #374151;
  background: #f9fafb;
  font-size: 14px;
  cursor: pointer;
}

.header-user:hover {
  border-color: #cbd5e1;
  background: #f3f4f6;
}

.dropdown-arrow {
  color: #6b7280;
  font-size: 16px;
  line-height: 1;
}

.layout-content {
  flex: 1;
  min-height: 0;
  padding: 24px;
  overflow: auto;
}

.content-panel {
  min-height: calc(100vh - 120px);
  padding: 24px;
  border: 1px solid #e7eaf0;
  border-radius: 8px;
  background: #ffffff;
}

@media (max-width: 768px) {
  .layout {
    flex-direction: column;
  }

  .layout-sidebar {
    flex: none;
  }

  .layout-header {
    height: auto;
    align-items: flex-start;
    gap: 12px;
    padding: 18px;
  }

  .layout-content {
    padding: 16px;
  }

  .content-panel {
    min-height: auto;
    padding: 18px;
  }
}
</style>
