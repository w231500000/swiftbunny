<script setup>
import { getCategoryFilterAPI,getSubCategoryAPI } from '@/apis/category'
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { getGoodsAPI } from '@/apis/home'

// 獲取麵包屑導航數據
const categoryData = ref({});
const route = useRoute();

const getCategoryData = async () => {
  const res = await getCategoryFilterAPI(route.params.id);
  console.log(res); // 檢查返回的數據
  categoryData.value = res.result; // 確保這裡的 res.result 是正確的
}

onMounted(() => {
  getCategoryData();
})

//獲取基礎列表數據
const goodList = ref([]);
const reqData = ref({
  categoryId: route.params.id,
  page: 1,
  pageSize: 20,
  sortField:"publishTime",
})
const getGoodList = async () => {
  const res = await getSubCategoryAPI(reqData.value)
  console.log(res); // 檢查返回的數據
  goodList.value = res.result.items; // 確保這裡的 res.result 是正確的
}

onMounted(() => getGoodList())


const goodsProduct = ref([])
onMounted(async () => {
  const result = await getGoodsAPI()
  goodsProduct.value = result.result
})

// tab切換回調
const tabChange = () => {
  reqData.value.page = 1
  getGoodList()
}

// 無限滾動
const disabled = ref(false)
const load = async() => {
  console.log('load')
  // 獲取下一頁數據
  reqData.value.page++
  const res = await getSubCategoryAPI(reqData.value)
  goodList.value = [...goodList.value,...res.result.items]
  // 加載完畢 停止監聽
  if(res.result.items.length === 0) {
    disabled.value = true
  }
}

</script>

<template>
  <div class="top-category">
    <div class="container m-top-20">
      <!-- 麵包屑 -->
      <div class="bread-container">
        <el-breadcrumb separator=">">
          <el-breadcrumb-item :to="{ path: '/' }">首頁</el-breadcrumb-item>
          <el-breadcrumb-item v-if="category" :to="{ path: `/category/${categoryData.parentId}` }">{{ categoryData.parentName }}</el-breadcrumb-item>
          <el-breadcrumb-item>{{ categoryData?.name }}</el-breadcrumb-item>
        </el-breadcrumb>
      </div>
      <div class="sub-container">
        <el-tabs v-model="reqData.sortField" @tab-change="tabChange">
          <el-tab-pane label="最新商品" name="publishTime"></el-tab-pane>
          <el-tab-pane label="最高人氣" name="orderNum"></el-tab-pane>
          <el-tab-pane label="評論最多" name="evaluateNum"></el-tab-pane>
        </el-tabs>
      </div>
      <div class="body" v-infinite-scroll="load" :infinite-scroll-disabled="disabled">
        <!-- 商品列表 -->
        <ul class="goods-list">
          <li v-for="good in goodList" :key="good.id">
            <RouterLink to="/" class="goods-item">
              <img :src="good.picture" alt="" />
              <p class="name ellipsis">{{ good.name }}</p>
              <p class="desc ellipsis">{{ good.desc }}</p>
              <p class="price">${{ good.price }}</p>
            </RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>



<style scoped lang="scss">
.top-category {
  h3 {
    font-size: 28px;
    color: #666;
    font-weight: normal;
    text-align: center;
    line-height: 100px;
  }

  .sub-list {
    margin-top: 20px;
    background-color: #fff;

    ul {
      display: flex;
      padding: 0 32px;
      flex-wrap: wrap;

      li {
        width: 168px;
        height: 160px;


        a {
          text-align: center;
          display: block;
          font-size: 16px;

          img {
            width: 100px;
            height: 100px;
          }

          p {
            line-height: 40px;
          }

          &:hover {
            color: $xtxColor;
          }
        }
      }
    }
  }


    .sub-container{
      background-color: #fff;
    }

    .body {
      display: flex;
      justify-content: space-around;
      padding: 0 40px 30px;
      background-color: #fff;
    }


  .bread-container {
    padding: 25px 0;
  }
}

.home-banner {
  width: 1240px;
  height: 500px;
  margin: 0 auto;


  img {
    width: 100%;
    height: 500px;
  }
}

.goods-list {

  margin-left: 20px;
  width: 1000px;
  display: flex;
  flex-wrap: wrap;

  li {
    width: 200px;
    height: 280px;
    margin-right: 60px;
    margin-bottom: 10px;

    &:nth-last-child(-n + 4) {
      margin-bottom: 0;
    }

    &:nth-child(4n) {
      margin-right: 0;
    }

    &:hover {
      transform: translate3d(0, -3px, 0);
      box-shadow: 0 3px 8px rgb(0 0 0 / 20%);
    }
  }
}
</style>
