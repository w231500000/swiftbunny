import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

import App from './App.vue'
import router from './router'

// 引入初始化樣式文件
import '@/styles/common.scss'

import { useIntersectionObserver } from '@vueuse/core'

// 引入全局組件插件
import { componentPlugin } from '@/components'

// 測試接口函數
import { getCategory } from '@/apis/testAPI'
getCategory().then(res => {
  console.log(res)
})


// 引入 FontAwesome
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faUser, faHeart, faCommentDots, faCircleQuestion, faTags, faBoxArchive, faFishFins, faMagnifyingGlass, faCartShopping, faXmark } from '@fortawesome/free-solid-svg-icons'
import { faFacebook, faInstagram } from '@fortawesome/free-brands-svg-icons'

// 添加需要的 icon
library.add(faUser, faHeart, faCommentDots, faCircleQuestion, faFacebook, faInstagram, faTags, faBoxArchive, faFishFins, faMagnifyingGlass, faCartShopping, faXmark )



const app = createApp(App)
const pinia = createPinia()
// 註冊持久化插件
pinia.use(piniaPluginPersistedstate)

app.use(pinia)
app.use(router)
app.use(componentPlugin)

// 將 FontAwesomeIcon 註冊為全局組件
app.component('font-awesome-icon', FontAwesomeIcon)

app.mount('#app')

// 定義全局指令

app.directive('img-lazy', {
  mounted (el, binding) {
    // el:指令綁定的那個元素img
    // binding: binding.value 指令等於號後面綁定的表達式的值 圖片url
    console.log(el, binding.value)
    useIntersectionObserver(
      el,
      ([{ isIntersecting }]) => {
        console.log(isIntersecting)
        if( isIntersecting ) {
          //進入視口區域
          el.src = binding.value
        }
      },
    )
  }
})
