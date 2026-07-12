<script setup lang="ts">
const users = [
  { name: 'Admin', role: '管理员', status: '启用' },
  { name: 'Editor', role: '编辑', status: '启用' },
  { name: 'Visitor', role: '访客', status: '停用' },
]
</script>

<template>
  <div class="user-page">
    <div class="page-title">
      <h1>用户管理</h1>
      <p>管理系统用户、角色和账号状态。</p>
    </div>

    <el-table
      :data="users"
      class="user-table"
      border
    >
      <el-table-column
        prop="name"
        label="账号"
      />
      <el-table-column
        prop="role"
        label="角色"
      />
      <el-table-column
        prop="status"
        label="状态"
      />
    </el-table>
  </div>
</template>

<style scoped>
.page-title h1 {
  margin: 0;
  color: #111827;
  font-size: 24px;
  font-weight: 700;
}

.page-title p {
  margin: 8px 0 0;
  color: #6b7280;
  font-size: 14px;
}

.user-table {
  width: 100%;
  margin-top: 24px;
}
</style>
