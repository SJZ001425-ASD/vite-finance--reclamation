<template>
  <div class="v-aside-template">
    <el-scrollbar class="v-scrollbar">
      <el-menu
        :default-active="defaultActive"
        :unique-opened="uniqueOpened"
        :router="isRouter"
        :collapse="isCollapse"
        :collapse-transition="isCollapseTransition"
        class="v-menu-vertical-demo"
        @select="handleMenuClick"
      >
        <menu-recursive :menu-list="menuList" />
      </el-menu>
    </el-scrollbar>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { useConfigStore } from "@/store/configuration.js";
import { useRoute, useRouter } from "vue-router";
import menuRecursive from "./menuRecursive";
import { ajaxMenuListApi } from "@/api";
// 获取 store 实例
const configStore = useConfigStore();
// 页面加载时默认激活菜单的 index
// const defaultActive = ref("");
// 是否启用 vue-router 模式。 启用该模式会在激活导航时以 index 作为 path 进行路由跳转 使用 default-active 来设置加载时的激活项。
const isRouter = ref(false);
// 是否开启折叠动画
const isCollapseTransition = ref(true);
// 是否只保持一个子菜单的展开
const uniqueOpened = ref(false);
// 菜单数据
const menuList = ref([]);
// 是否水平折叠收起菜单（仅在 mode 为 vertical 时可用）从store中获取
const isCollapse = computed(() => configStore.isCollapse);
// 路由信息
const route = useRoute();
const router = useRouter();
// 页面加载时默认激活菜单的 index
const defaultActive = computed(() => {
  return configStore.state.defaultActive;
});
/**
 * @description 菜单激活回调
 * @param {Object}[active]-menu菜单index值
 */
const handleMenuClick = (active, pathList, pathObj, isBoolen = false) => {
  configStore.setDefaultActive(active);
  if (active !== route.path || isBoolen) {
    // 先更新记录，再跳转
    configStore.updateMenuRoute(active);
    router.push(active);
  }
};
/**
 * @description 接口 - 菜单列表数据
 */
const axiosMenuListApi = async () => {
  const list = await configStore.getAjaxMenuListApi();
  menuList.value = list;
  if (menuList.value?.length > 0) {
    const active = configStore.currentMenuRoute || menuList.value[0]?.path;
    handleMenuClick(active, null, null, true);
  }
};
onMounted(() => {
  axiosMenuListApi();
});
</script>

<style scoped lang="scss">
.v-aside-template {
  width: 100%;
  height: 100%;
  .v-menu-vertical-demo {
    border-right: none;
  }
}
</style>
