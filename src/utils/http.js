// axios基礎的封裝
import axios from "axios";

const httpInstance = axios.create({
  baseURL:'http://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout:10000
})

// 攔截器
// 請求攔截器
httpInstance.interceptors.request.use(config => {
    // 在發送請求之前做某事
    return config; // 必須返回 config
  }, e => Promise.reject(e));

// 響應攔截器
httpInstance.interceptors.response.use(res =>res.data, e => {
    // 在響應到達之前做某事
    return Promise.reject(e); // 必須返回響
  });

export default httpInstance
