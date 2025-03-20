// createRouter:創建router實例
// createWebHistory:使用html5的history模式

import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login/index.vue' // 引入login頁面
import Layout from '@/views/Layout/index.vue' // 引入layout頁面
import Home from '@/views/Home/index.vue' // 引入home頁面
import Category from '@/views/Category/index.vue' // 引入category頁面




const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  // 路由配置path和component對應關係的位置
  routes: [
    {
      path: '/',
      component: Layout,
      children:[
        {
          path: '',
          component: Home
        },
        {
          path: 'category/:id',
          component: Category
        }
      ]
    },
    {
      path: '/login',
      component: Login,
    },
  ],
})

export default router
