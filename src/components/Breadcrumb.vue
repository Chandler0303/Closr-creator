<template>
  <el-breadcrumb separator="/">
    <el-breadcrumb-item v-for="(item, index) in breadcrumbList" :key="index">
      <template v-if="index !== breadcrumbList.length - 1">
        <a @click="navigate(item.path)">{{ item.label }}</a>
      </template>
      <template v-else>
        {{ item.label }}
      </template>
    </el-breadcrumb-item>
  </el-breadcrumb>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

// 这里可以根据路由 meta 定义面包屑
const breadcrumbList = computed(() => {
  const matched = route.matched
  return matched.map(r => ({
    path: r.path,
    label: r.meta.title || r.name || r.path
  }))
})

const navigate = (path: string) => {
  router.push(path)
}
</script>

<style scoped lang="scss">
.el-breadcrumb {
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    font-size: 0.85rem;
    margin-bottom: 0.5rem;
  }
}
</style>
