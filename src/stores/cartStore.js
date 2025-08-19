// 封裝購物車模塊

import { defineStore } from 'pinia'
import { ref } from 'vue'
import { computed } from 'vue'
import { useUserStore } from './userStore'
import { insertCartAPI, findNewCartAPI, delCartAPI } from '@/apis/cart'

export const useCartStore = defineStore('cart',() => {
  const userStore = useUserStore()
  const isLogin = computed(() => userStore.userInfo.token)
  // 1.定義state - cartList
  const cartList = ref([])

  // 獲取最新購物車列表action
  const updateNewList = async() => {
    const res = await findNewCartAPI()
    cartList.value = res.result
  }

  // 2.定義action - addCart
  const addCart = async(goods) => {
    const {skuId, count} = goods
    if (isLogin.value){
      // 登入時調用接口
      // 登入之後的加入購物車邏輯
      await insertCartAPI({skuId,count})
      updateNewList()
    }else {
      // 非登入時操作本地
      // 添加購物車操作
      // 已添加過 - count + 1
      // 未添加過 - push
      // 思路: 通過匹配傳遞過來的生品對象中的skuIds能不能在cartList中找到對應的數據，找到了就是已添加過，沒找到就是未添加
      const item = cartList.value.find((item) => goods.skuId === item.skuId)
      if (item){
        // 找到了
        item.count++
      }else {
        // 沒找到
        cartList.value.push(goods)
      }
    }
  }

  // 刪除購物車
  const delCart = async(skuId) => {
    if (isLogin.value){
      // 調用接口實現購物車中的刪除功能
      await delCartAPI([skuId])
      updateNewList()
    }else {
    // 思路: 1.找到要刪除項的下標值 - splice拼接
    // 2. 使用數組的過濾方法 - filter篩選
    const idx = cartList.value.findIndex((item) => skuId === item.skuId)
    cartList.value.splice(idx,1)
    }
  }

  // 清除購物車
  const clearCart = () => {
    cartList.value = []
  }

  // 單選功能
  const singleCheck = (skuId, selected) => {
    // 通過skuId找到要修改的那一項，然後把他的selected修改為傳過來的
    const item = cartList.value.find((item) => item.skuId === skuId)
    item.selected = selected
  }

  // 全選功能
  const allCheck = (selected) => {
    // 把cartList中的每一項的selected都設置為當前的全框選狀態
    cartList.value.forEach((item) => item.selected = selected)
  }

  // 計算屬性
  // 1. 總數量 所有項的count之和(a:累加器，表示之前計算出的總價鉻 c:當前商品對象，包含商品的count和price)
  const allCount = computed(() => cartList.value.reduce((a,c) => a + c.count, 0))
  // 2. 總價 所有項的count * price之和
  const allPrice = computed(() => cartList.value.reduce((a,c) => a + c.count * c.price, 0))

  // 3. 已選擇數量
  const selectedCount = computed(() => cartList.value.filter(item => item.selected).reduce((a,c) => a + c.count, 0))
  // 4. 已選擇商品價錢合計
  const selectedPrice = computed(() => cartList.value.filter(item => item.selected).reduce((a,c) => a + c.count * c.price, 0))
  // 是否全選
  const isAll = computed(() => cartList.value.every((item) => item.selected))

  return {
    cartList,
    allCount,
    allPrice,
    isAll,
    selectedCount,
    selectedPrice,
    clearCart,
    addCart,
    delCart,
    singleCheck,
    allCheck,
    updateNewList
  }
},{
  persist: true,
}
)
