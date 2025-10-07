import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/home/home.vue'
import Order from '@/pages/Order.vue'
import Message from '@/pages/Message.vue'

const routes = [
  { path: '/', redirect: '/home' },
  { path: '/home', component: Home, meta: { title: 'Home' } },
  { path: '/order', component: Order, meta: { title: 'Order' } },
  { path: '/message', component: Message, meta: { title: 'Message' } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
