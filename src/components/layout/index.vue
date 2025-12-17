<template>
  <div class="v-layout-template">
    <el-container class="v-container">
      <el-header class="v-header">
        <!-- 头部组件 -->
        <v-header />
      </el-header>
      <el-container class="v-container is-height">
        <el-aside class="v-aside" :width="asideWidth">
          <!-- 侧边栏组件 -->
          <v-aside />
        </el-aside>
        <el-main class="v-main">
          <!-- 设置组件 -->
          <v-setting />
          <!-- 路由显示公共组件 -->
          <v-main />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup>
// 头部组件
import vHeader from "./headerTemplate";
// 侧边栏组件
import vAside from "./asideTemplate";
// 内容区组件
import vMain from "./mainTemplate.vue";
// 设置弹框组件
import vSetting from "./settingDrawer";
import { computed, ref } from "vue";
import { useConfigStore } from "@/store/configuration.js";
// 获取 store 实例
const configStore = useConfigStore();
// 监听 - 侧边栏宽度设置
const asideWidth = computed(() => {
  return configStore.isCollapse ? "4rem" : "13.75rem";
});
</script>

<style lang="scss" scoped>
.v-layout-template {
  height: 100vh;
  position: relative;
  .v-container {
    &.is-height {
      height: calc(100vh - 3.125rem);
    }
    .v-header {
      height: 3.125rem;
      padding: 0;
      border-bottom: 1px solid var(--el-border-color-light);
      background: var(--el-bg-color);
    }
    .v-aside {
      height: 100%;
      overflow: hidden;
      box-shadow: var(--el-box-shadow);
      border-right: 1px solid var(--el-border-color-light);
      transition: width 0.3s ease-in-out;
      background: var(--el-bg-color);
    }
    .v-main {
      padding: 0;
      position: relative;
      overflow: hidden;
      background-color: var(--el-bg-color-page);
      .v-router-view {
        background-color: var(--el-bg-color);
      }
    }
  }
}
</style>
