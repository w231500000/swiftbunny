// axios基礎的封裝
import axios from "axios";
import 'element-plus/es/components/message/style/css'
import { ElMessage } from 'element-plus'
import { useUserStore } from "@/stores/userStore";
import router from "@/router";

const httpInstance = axios.create({
  baseURL:'http://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout:10000
})

// 攔截器
// axios請求攔截器
httpInstance.interceptors.request.use(config => {
    // 1.從pinia獲取token數據
    const userStore = useUserStore()
    // 2.按照後端要求設置token數據
    const token = userStore.userInfo.token
    if(token){
      config.headers.Authorization = `Bearer ${token}`
    }
    // 在發送請求之前做某事
    return config; // 必須返回 config
  }, e => Promise.reject(e))

// axios響應攔截器
httpInstance.interceptors.response.use(res =>res.data, e => {
  const userStore = useUserStore()
    // 統一錯誤提示
    ElMessage({
      message:e.response.data.message,
      type:'warning'
    })
    // 401token過期處理
    // 1.清除本地用戶數據
    // 2.跳轉到登錄頁面
    if(e.response.status === 401){
      userStore.clearUserInfo()
      router.push('/login')
    }
    // 在響應到達之前做某事
    return Promise.reject(e) // 必須返回響
  });

export default httpInstance
