// 封裝購物車相關接口
import request from '@/utils/http'

// 1.調用加入購物車接口
export const insertCartAPI = ({skuId,count}) => {
  return request({
    url: '/member/cart',
    method: 'POST',
    data: {
      skuId,
      count
    }
  })
}

// 2.獲取最新(登入前)的購物車列表
export const findNewCartAPI = () => {
  return request({
    url: '/member/cart'
  })
}

// 刪除購物車
export const delCartAPI = (ids) => {
  return request({
    url: '/member/cart',
    method: 'DELETE',
    data: {
      ids
    }
  })
}

// 合併購物車
export const mergeCartAPI = (data) => {
  return request({
    url: '/member/cart/merge',
    method: 'POST',
    data
  })
}
