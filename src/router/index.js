// createRouter:創建router實例
// createWebHistory:使用html5的history模式

import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login/index.vue' // 引入login頁面
import Layout from '@/views/Layout/index.vue' // 引入layout頁面
import Home from '@/views/Home/index.vue' // 引入home頁面
import Category from '@/views/Category/index.vue' // 引入category頁面
import SubCategory from '@/views/SubCategory/index.vue' // 引入subcategory頁面
import Detail from '@/views/Detail/index.vue' // 引入detail頁面
import CartList from '@/views/CartList/index.vue' // 引入cartlist頁面
import Checkout from '@/views/Checkout/index.vue' // 引入checkout頁面
import Pay from '@/views/Pay/index.vue' // 引入pay頁面
import PayBack from '@/views/Pay/PayBack.vue' // 引入payback頁面
import Member from '@/views/Member/index.vue' // 引入member頁面
import UserInfo from '@/views/Member/components/UserInfo.vue' // 引入userinfo頁面
import UserOrder from '@/views/Member/components/UserOrder.vue' // 引入userorder頁面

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
        },
        {
          path: 'category/sub/:id',
          component: SubCategory
        },
        {
          path: 'detail/:id',
          component: Detail
        },
        {
          path: 'cartlist',
          component: CartList
        },
        {
          path: 'checkout',
          component: Checkout
        },
        {
          path: 'pay',
          component: Pay
        },
        {
          path: 'paycallback',
          component: PayBack
        },
        {
          path: 'member',
          component: Member,
          children:[
            {
              path: '',
              component: UserInfo
            },
            {
              path: 'order',
              component: UserOrder
            }
          ]
        }
      ]
    },
    {
      path: '/login',
      component: Login,
    },
  ],

  //路由滾動行為訂製
  scrollBehavior(){
    return {
      top: 0
    }
  }
})

export default router
