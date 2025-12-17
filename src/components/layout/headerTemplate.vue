/** * @description 头部组件 */
<template>
  <div class="v-header-template">
    <div class="v-left">
      <img
        src="https://element-plus.org/images/element-plus-logo.svg"
        alt="Element Plus Logo"
        width="128px"
        height="28px"
        @click="handleCollapseClick"
      />
    </div>
    <div class="v-right">
      <el-text class="v-text" @click="handleTextClick">
        Default公司
        <el-icon><ArrowDown /></el-icon>
      </el-text>
      <el-divider direction="vertical" />
      <!-- 年份 -->
      <el-dropdown
        class="v-dropdown"
        trigger="click"
        @command="handleDropdownCommand($event, 'year')"
      >
        <div class="v-dropdown-text">
          <span>{{ yearValue.label }}</span>
          <el-icon><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item
              v-for="(item, index) in state.yearData"
              :key="index"
              :command="item"
              :class="{
                'v-dropdown-menu__item': true,
                'is-active': item.value === yearValue.value,
              }"
            >
              {{ item.label }}
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
      <el-divider direction="vertical" />
      <!-- 月份 -->
      <el-dropdown
        class="v-dropdown"
        trigger="click"
        @command="handleDropdownCommand($event, 'month')"
      >
        <div class="v-dropdown-text">
          <span>{{ monthValue.label }}</span>
          <el-icon><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item
              v-for="(item, index) in state.monthData"
              :key="index"
              :command="item"
              :class="{
                'v-dropdown-menu__item': true,
                'is-active': item.value === monthValue.value,
              }"
            >
              {{ item.label }}
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
      <el-divider direction="vertical" />
      <!-- 消息 -->
      <el-badge
        class="v-badge"
        :color="setBadgeColorStyle"
        is-dot
        :value="badgeValue"
        :offset="[-20, 0]"
        @click="handleBadgeClick"
      >
        <el-icon size="16px"><BellFilled /></el-icon>
      </el-badge>
      <el-divider direction="vertical" />
      <!-- 用户信息 -->
      <el-dropdown class="v-dropdown" trigger="click">
        <div class="v-dropdown-text">
          <el-avatar class="v-avatar" :size="25" :src="avatarUrl" />
          <span>某某某</span>
          <el-icon><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item icon="UserFilled">用户信息</el-dropdown-item>
            <el-dropdown-item icon="Comment" divided>权限信息</el-dropdown-item>
            <el-dropdown-item icon="Fold" divided>退出</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref, toRefs, watch } from "vue";
import { getYearsData, getMonthsDate } from "@/utils/times.js";
import { useConfigStore } from "@/store/configuration.js";
defineOptions({
  name: "header-template",
});
const state = reactive({
  avatarUrl:
    "https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg" ||
    "https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png",
  badgeValue: 0,
  monthValue: {},
  monthData: getMonthsDate(),
  yearValue: {},
  yearData: getYearsData(),
});

const { avatarUrl, badgeValue, monthValue, yearValue } = toRefs(state);

const configStore = useConfigStore();

const setBadgeColorStyle = computed(() => {
  const el = document.documentElement;
  const color = getComputedStyle(el).getPropertyValue(
    `--el-color-${badgeValue.value > 0 ? "danger" : "success"}`
  );
  return color;
});
/**
 * @description 当下拉项被点击时触发，参数是从下拉菜单中发送的命令
 * @param { Object } [e]
 * @param { String } [type]
 */
const handleDropdownCommand = (e, type) => {
  if (type === "year") {
    yearValue.value = e;
    configStore.setYear(e);
  } else if (type === "month") {
    monthValue.value = e;
    configStore.setMonth(e);
  }
};
/**
 * @description 公司弹框
 */
const handleTextClick = () => {
  alert("弹框");
};
/**
 * @description 消息弹框
 */
const handleBadgeClick = () => {
  alert("弹框");
};
/**
 * @description 是否开启isCollapse
 */
const handleCollapseClick = () => {
  configStore.setIsCollapse(!configStore.isCollapse);
};
onMounted(() => {
  yearValue.value = configStore.yearValue;
  monthValue.value = configStore.monthValue;
});
</script>

<style lang="scss" scoped>
.v-header-template {
  display: flex;
  height: 100%;
  overflow: hidden;
  align-items: center;
  .v-left {
    display: flex;
    width: 13.75rem;
    align-items: center;
    justify-content: center;
    img {
      cursor: pointer;
    }
  }
  .v-right {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: flex-end;
    height: 100%;
    .v-dropdown,
    .v-badge,
    .v-text {
      cursor: pointer;
      padding: 0 1.5rem;
      color: var(--el-text-color-primary);
    }
    .v-text {
      color: var(--el-text-color-primary);
      i {
        font-size: var(--el-font-size-extra-small);
      }
    }
    .v-dropdown-text {
      color: var(--el-text-color-primary);
      outline: none;
      border: none;
      display: flex;
      align-items: center;
      .v-avatar {
        margin-right: 0.5rem;
      }
      i {
        font-size: var(--el-font-size-extra-small);
        padding-left: 0.325rem;
      }
    }
  }
}
:deep(.v-dropdown-menu__item.is-active) {
  color: var(--el-color-primary);
}
</style>
