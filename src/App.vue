<template>
  <el-container style="height: 100vh;">
    <!-- 左侧菜单 -->
    <el-aside :width="isMobile ? '0' : '200px'" class="sidebar" :style="{ display: isMobile ? 'none' : 'block' }">
      <Sidebar />
    </el-aside>

    <el-container>
      <!-- 顶部信息栏 -->
      <el-header v-if="!isMobile" height="60px" class="header-bar">
        <!-- <HeaderBar @toggleSidebar="toggleSidebar" /> -->
      </el-header>

      <!-- 主体路由 -->
      <el-main class="main-container">
        <Breadcrumb v-if="!isMobile" />
        <router-view />
      </el-main>
    </el-container>

    <!-- 移动端 Drawer 菜单 -->
    <el-drawer :visible.sync="drawer" direction="ltr" size="200px">
      <Sidebar @select="drawer=false" />
    </el-drawer>
  </el-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Sidebar from './components/Sidebar.vue'
import HeaderBar from './components/HeaderBar.vue'
import Breadcrumb from './components/Breadcrumb.vue'
import { useMobile } from './hooks/useMobile'

const drawer = ref(false)
const { isMobile } = useMobile()
const toggleSidebar = () => {
  if (isMobile.value) {
    drawer.value = true
  }
}
</script>

<style lang="scss" scoped>
.sidebar {
  background: #2d3a4b;
  color: #fff;
  height: 100%;
}

.header-bar {
  background: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 1rem;
}

.main-container {
  padding: 1rem 5rem;
  background: #f7f7fb;
  height: calc(100% - 60px);
  overflow-y: auto;
}

/* 移动端重写 */
  @media (max-width: 768px) {
    .main-container{
      padding: 0rem;
      height: 100%;
    }
  }

</style>
