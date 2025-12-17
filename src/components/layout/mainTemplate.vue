<template>
  <div class="v-main-body">
    <!-- tag-view组件 -->
    <el-collapse-transition>
      <v-tag-views v-show="configStore.isTagsView" />
    </el-collapse-transition>
    <router-view class="v-main-body__content"></router-view>
  </div>
</template>

<script setup>
// tagViews组件
import vTagViews from "./tagViews.vue";
import { useConfigStore } from "@/store/configuration.js";
import { reactive } from "vue";
// 获取 store 实例
const configStore = useConfigStore();
// state配置数据
const state = reactive({
  scrollbarWrapStyle: {
    background: "var(--el-bg-color)",
    boxShadow: "var(--el-box-shadow-light)",
    borderRadius: "0.5rem",
  },
});
</script>

<style scoped lang="scss">
.v-main-body {
  display: flex;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
  .v-main-body__content {
    flex: 1;
    overflow: hidden;
  }
}
</style>
