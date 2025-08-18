import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getCategoryAPI } from '@/apis/layout.js'

export const useCategoryStore = defineStore('category', () => {
 //導航列表數據管理
 //state 導航列表數據
 const categoryList = ref([])

 //action 獲取導航列表數據
  const getCategory = async() => {
  const res = await getCategoryAPI()
  categoryList.value = res.result
}

 return {
  categoryList,
  getCategory
 }
})
