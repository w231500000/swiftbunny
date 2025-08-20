<script setup>
import { RouterView } from 'vue-router';


</script>

<template>
<!-- 一級路由出口組件 -->
<RouterView/>
</template>

<style lang="scss">
/* 覆蓋 Element Plus primary 按鈕顏色 */
.el-button--primary {
  background-color: #ff891b !important;      /* 主色綠色 */
  border-color: #ff891b !important;
  color: #fff !important;
  transition: background-color 0.3s;
}

.el-button--primary:hover {
  background-color: rgba(255, 136, 0, 0.8) !important; /* hover 色 */
  border-color: rgba(255, 136, 0, 0.8) !important;
}

.el-button--primary:active {
  background-color: #ff5c1b !important; /* 按下色 */
  border-color: #ff5c1b !important;
}
</style>
