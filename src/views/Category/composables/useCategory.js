// 封裝分類數據業務相關代碼

import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { onBeforeRouteUpdate } from 'vue-router'
import { getCategoryAPI } from '@/apis/category'

export function useCategory() {
  // 分類數據
  const categoryData = ref({})
  const route = useRoute()
  const getCategory = async (id = route.params.id) => {
  const res = await getCategoryAPI(id)
  categoryData.value = res.result
  }
  onMounted(() => getCategory())
  // 當頁面加載完成時，獲取分類數據

  // 目標:路由參數變化的時候，可以把分類數據接口重新發送
  onBeforeRouteUpdate((to) => {
  console.log('路由參數變化了');
  // 存在問題:使用最新路由參數請求最新的分類數據
  getCategory(to.params.id)
  })
  return {
    categoryData: categoryData,
  }
}
