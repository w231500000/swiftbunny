<script setup>
import LayoutNav from './components/LayoutNav.vue';
import LayoutHeader from './components/LayoutHeader.vue';
import LayoutFooter from './components/LayoutFooter.vue';
import LayoutFixed from './components/LayoutFixed.vue';

// 觸發獲取導航列表的action
import { useCategoryStore } from '@/stores/categoryStore';
import { onMounted } from 'vue';
const categoryStore = useCategoryStore();

onMounted(() => categoryStore.getCategory())
</script>

<template>
  <div class="layout-container">
    <LayoutFixed/>
    <LayoutNav/>
    <LayoutHeader/>
    <!-- 添加key 破壞他的復用機制 強制銷毀重建 -->
    <!-- <RouterView :key="$route.fullPath"/> -->
    <RouterView />
    <LayoutFooter/>

  </div>
</template>





<style lang="scss" scoped>

.layout-container {
  display: flex;
  flex-direction: column;
  width: 100vw; /* 確保容器佔滿寬度 */
}

</style>
