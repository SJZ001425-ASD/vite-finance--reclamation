<template>
  <template v-for="(item, index) in menuList" :key="index">
    <!-- 有子菜单的项 -->
    <el-sub-menu
      v-if="item.children && item.children.length"
      :index="item.path"
    >
      <template #title>
        <el-icon v-if="item.icon" style="color: var(--el-color-primarys)">
          <component :is="item.icon"></component>
        </el-icon>
        <div v-else style="margin-left: 10px"></div>
        <span>{{ item.label }}</span>
      </template>

      <!-- 递归渲染子菜单 -->
      <menu-recursive :menu-list="item.children" />
    </el-sub-menu>

    <!-- 无子菜单的项 -->
    <el-menu-item v-else :index="item.path">
      <el-icon
        v-if="item.icon"
        class="v-icon"
        style="color: var(--el-color-primarys)"
      >
        <component :is="item.icon"></component>
      </el-icon>
      <div v-else style="margin-left: 10px"></div>
      <span>{{ item.label }}</span>
    </el-menu-item>
  </template>
</template>

<script setup>
import { computed, ref, toRefs } from "vue";
defineOptions({
  name: "menu-recursive",
});
const props = defineProps({
  menuList: {
    type: Array,
    default: [],
  },
});
const { menuList } = toRefs(props);
const iconSize = ref("1rem");
</script>

<style scoped lang="scss">
.el-menu-item {
  &::before {
    content: "";
    position: absolute;
    right: 0;
    bottom: 0;
    width: 0;
    height: 2px;
    background: var(--el-color-primary);
    transition: all 1s;
  }
  &:hover::before {
    left: 0;
    width: 100%;
  }
}
</style>
