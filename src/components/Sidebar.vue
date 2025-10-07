<template>
  <h1 class="sidebar-header">
    Closr
  </h1>
  <el-menu
    :default-active="active"
    class="el-menu-vertical-demo"
    background-color="#FFFFFF"
    text-color="#1F1F1F"
    active-text-color="#fff"
    @select="handleSelect"
  >
    <el-menu-item index="/home">
      <img src="@/assets/img/home.png" alt="home" />
      Home
    </el-menu-item>
    <el-menu-item index="/order">
      <img src="@/assets/img/order.png" alt="order" />
      Order
    </el-menu-item>
    <el-menu-item index="/message">
      <img src="@/assets/img/message.png" alt="message" />
      Message
    </el-menu-item>
  </el-menu>
</template>

<script setup lang="ts">
import { ref, watchEffect } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const active = ref(route.path)

watchEffect(() => {
  active.value = route.path
})

const handleSelect = (index: string) => {
  router.push(index)
  // emit 事件可用于移动端 Drawer 自动关闭
  // emit('select')
}
</script>

<style lang="scss" scoped>
.sidebar-header {
  height: 74px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: #0B1526;
  background-color: #fff;
}
.el-menu{
  padding: 0 30px;
}
.el-menu-item.is-active {
  background-color: #1F1F1F;
}
.el-menu-item{
  border-radius: 8px;
  font-size: 16px;
  height: 40px;
  margin-bottom: 10px;
  img{
    width: 20px;
    height: 20px;
    margin-right: 0.5rem;
    vertical-align: middle;
  }
  :hover{
    background-color: rgb(234.6, 241.5, 255);
  }
}
.el-menu-vertical-demo {
  border-right: none;
  height: 100%;
}
</style>
