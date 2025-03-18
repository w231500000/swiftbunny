<script setup>
import LayoutNav from './components/LayoutNav.vue';
import LayoutHeader from './components/LayoutHeader.vue';
import LayoutFooter from './components/LayoutFooter.vue';
</script>

<template>
  <div class="layout-container">
    <LayoutNav/>
    <LayoutHeader/>
    <RouterView/>
    <LayoutFooter/>

  </div>
</template>





<style lang="scss" scoped>

.layout-container {
  display: flex;
  flex-direction: column;
  width: 100vw; /* 確保容器佔滿寬度 */
  height: 100vh; /* 確保容器至少佔滿整個視窗高度 */
}

</style>
