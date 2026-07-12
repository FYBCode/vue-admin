<script setup lang="ts">

import {getUsers} from "@/api/users.ts";
import {ref} from "vue";
const page = ref(1)
const pageSize = ref(10)
const users = ref([])
const loading = ref(false)

const search = ref({})

async function getUsersList(){
  try {
    loading.value = true
    const res = await getUsers({
      page: page.value,
      pageSize: pageSize.value
    })
    console.log(res.data)
    users.value = res.data.list
  } finally {
    loading.value = false
  }
}
getUsersList()
</script>

<template>
  <div class="user-page">
    <div class="page-title">
      <el-form inline>
        <el-form-item label="账号">
          <el-input v-model="search.username"  />
        </el-form-item>

        <el-form-item label="昵称">
          <el-input v-model="search.nickname"  />
        </el-form-item>

        <el-form-item label="状态">
          <el-select v-model="search.status">
            <el-option label="启用" :value="1" />
            <el-option label="禁用" :value="0" />
          </el-select>
        </el-form-item>

        <el-form-item>
          <el-button type="primary">搜索</el-button>
        </el-form-item>
      </el-form>

    </div>
    <el-button type="primary">添加用户</el-button>
    <el-table
        :data="users"
        class="user-table"
        border
    >
      <el-table-column
          prop="id"
          label="id"
      />
      <el-table-column
          prop="username"
          label="账号"
      />
      <el-table-column
          prop="nickname"
          label="昵称"
      />
      <el-table-column
          prop="role"
          label="角色"
      />
      <el-table-column
          prop="status"
          label="状态"
      />
      <el-table-column
          label="操作"
      >
        <el-button text>编辑</el-button>
        <el-button text>重置密码</el-button>
      </el-table-column>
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
