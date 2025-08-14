// 封裝購物車模塊

import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCartStore = defineStore('cart',() => {
  // 1.定義state - cartList
  const cartList = ref([])
  // 2.定義action - addCart
  const addCart = (goods) => {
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
  return {
    cartList,
    addCart
  }
},{
  persist: true,
}
)
