<template>
  <el-drawer
    v-model="drawerShow"
    :direction="direction"
    :show-close="false"
    :with-header="false"
    size="13.75rem"
    resizable
    append-to-body
    class="v-drawer"
  >
    <div class="v-body">
      <h3>系统布局配置</h3>
      <el-space direction="vertical" class="v-space w100">
        <div class="v-content w100">
          <el-text class="v-labe mx-1">主题色</el-text>
          <el-color-picker
            v-model="themeColor"
            show-alpha
            :predefine="predefineColors"
            :size="size"
          />
        </div>
        <div class="v-content w100">
          <el-text class="v-labe mx-1">开启Tags-View</el-text>
          <el-switch
            v-model="isTagsView"
            class="v-switch"
            :size="size"
            @change="handleChange"
          />
        </div>
        <div class="v-content wh100">
          <el-text class="v-label mx-1">暗黑模式</el-text>
          <el-switch
            v-model="isDark"
            class="v-switch"
            :size="size"
            :active-action-icon="Moon"
            :inactive-action-icon="Sunny"
            @change="handleIsdarkChange"
          />
        </div>
        <div class="v-content w100">
          <el-text class="v-labe mx-1">清除缓存</el-text>
          <el-button type="text" :size="size" link @click="handleRemoveStorage">
            清除缓存
          </el-button>
        </div>
      </el-space>
    </div>
  </el-drawer>
  <div class="v-inherit" @click="handleSettingClick">
    <el-icon color="#fff" size="20" class="v-icon">
      <Tools />
    </el-icon>
  </div>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useDark, useToggle } from "@vueuse/core";
import { useConfigStore } from "@/store/configuration.js";
import { Sunny, Moon } from "@element-plus/icons-vue";
// 获取 store 实例
const configStore = useConfigStore();
// Drawer 打开的方向 [ttb-top][rtl-right][btt-bottom][ltr-left]
const direction = ref("rtl");
// '' | 'large' | 'default' | 'small'
const size = ref("");
// Drawer 是否显示
const drawerShow = ref(false);
// 主题色
const themeColor = ref(configStore.themeColor || "#409EFF");
// tag-view 是否显示
const isTagsView = ref(false);
// 是否暗黑模式
// 初始化暗黑模式状态（默认会检测系统主题或本地存储）
const isDark = useDark();
const toggleDark = useToggle(isDark);
// 内置颜色
const predefineColors = ref([
  "#409EFF",
  "#67C23A",
  "#E6A23C",
  "#F56C6C",
  "#909399",
  "#ff1693",
  "#9c27b0",
]);

const handleSettingClick = () => {
  drawerShow.value = true;
};

const handleChange = (value) => {
  configStore.setIsTagsView(value);
};

const handleIsdarkChange = (value) => {
  configStore.setIsDark(value);
};

const handleRemoveStorage = () => {
  sessionStorage.clear();
  window.location.reload();
};

watch(
  themeColor,
  (newValue) => {
    console.log(123);
    const el = document.documentElement;
    // 获取 css 变量
    getComputedStyle(el).getPropertyValue(`--el-color-primary`);
    // 设置 css 变量
    el.style.setProperty("--el-color-primary", newValue);
    // 保存pinia
    configStore.setThemeColor(newValue);
  },
  {
    immediate: true,
  }
);

watch(drawerShow, (newValue) => {
  if (newValue) {
    isTagsView.value = configStore.isTagsView;
  }
});
// 监听isDark变化，同步更新html的class（关键）
watch(
  isDark,
  (newValue) => {
    if (newValue) {
      document.documentElement.classList.add("dark"); // 添加dark类启用暗黑模式
    } else {
      document.documentElement.classList.remove("dark"); // 移除dark类切换亮色模式
    }
  },
  { immediate: true }
); // 初始化时立即执行一次
</script>

<style scoped lang="scss">
.v-body {
  padding: 1rem;
  :deep(.el-space__item) {
    width: 100%;
    line-height: 2.5rem;
    border-bottom: 1px solid var(--el-border-color-light);
  }
  .v-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    .v-label {
      flex: 1;
    }
  }
}
.v-inherit {
  width: 2.5rem;
  height: 2.5rem;
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  background: var(--el-color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  border-top-left-radius: 0.375rem;
  border-bottom-left-radius: 0.375rem;
  transition: all 0.3s ease-in-out;
  cursor: pointer;
  z-index: 1000;
  .v-icon:hover {
    transform: scale(1.15);
  }
}
</style>
