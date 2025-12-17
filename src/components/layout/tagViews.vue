<template>
  <div class="v-tags-view-container">
    <el-scrollbar
      class="v-tags-scrollbar"
      ref="scrollContainer"
      wrap-class="v-tags-scrollbar__wrap"
      view-class="v-tags-scrollbar__view"
      height="2rem"
      @wheel.native.prevent="handleScroll"
    >
      <transition-group name="fade" tag="div" class="v-scrollbar-flex-content">
        <el-tag
          v-for="(tag, index) in visitedViews"
          :class="{ 'v-tag': true, 'is-active': tag?.path === isActive }"
          :key="tag?.name"
          :closable="tag?.name !== 'Dashboard'"
          :disable-transitions="false"
          @click="handleTagSelect(tag)"
          @close="handleTagClose(tag)"
          effect="plain"
        >
          {{ tag?.label }}
        </el-tag>
      </transition-group>
    </el-scrollbar>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, ref, watch } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useConfigStore } from "@/store/configuration.js";
import { isPlainObject } from "@/utils/composables";

const route = useRoute();
const router = useRouter();

const configStore = useConfigStore();

const scrollContainer = ref(null);

const isActive = ref(null);

const menuList = computed(() => {
  return configStore.state.menuList;
});

const visitedViews = computed(() => {
  return configStore.state.visitedViews;
});

const scrollWrapper = computed(() => {
  return scrollContainer.value.wrapRef;
});
watch(
  () => configStore.currentMenuRoute,
  (path) => {
    const _is = visitedViews.value?.some((s) => s?.path === path);
    if (!_is) {
      const obj = menuList.value.find((f) => f.path === path);
      if (isPlainObject(obj)) {
        visitedViews.value.push(obj);
        configStore.setVisitedViews(visitedViews.value);
      }
    }
    isActive.value = path;
  },
  {
    deep: true,
    immediate: true,
  }
);
/**
 * @description 滚轮事件触发-横向滚动
 * @param {object} [e]
 */
const handleScroll = (e) => {
  const eventDelta = e.wheelDelta || e.deltaY * 40;
  scrollWrapper.value.scrollLeft =
    scrollWrapper.value.scrollLeft - eventDelta / 4;
};
/**
 * @description 切换标签栏 - 跳转路由
 * @param {object}[tag]
 */
const handleTagSelect = (tag) => {
  isActive.value = tag.path;
  router.replace({ path: `/redirect${tag.path}` });
  configStore.setDefaultActive(isActive.value);
  // 先更新记录，再跳转
  configStore.updateMenuRoute(isActive.value);
};
/**
 * @description 删除标签栏 - 跳转路由
 * @param {object}[tag]
 */
const handleTagClose = (tag) => {
  const index = visitedViews.value.findIndex((f) => f.name === tag.name);
  visitedViews.value.splice(index, 1);
  if (tag.path === isActive.value) {
    const _is = visitedViews.value[index - 1] || visitedViews.value[index + 1];
    isActive.value = _is?.path;
    router.push(isActive.value);
    configStore.setDefaultActive(isActive.value);
  }
  configStore.setVisitedViews(visitedViews.value);
};

onMounted(() => {});
</script>

<style scoped lang="scss">
.v-tags-view-container {
  padding: 0.5rem 1rem 0 1rem;
  background: var(--el-bg-color);
  box-shadow: var(--el-box-shadow-light);
  .v-tags-scrollbar {
    padding-bottom: 0;
    .v-tags-scrollbar__wrap {
      display: flex;
      align-items: center;
    }
    .v-scrollbar-flex-content {
      white-space: nowrap;
    }
    .v-tag {
      cursor: pointer;
      margin-right: 0.625rem;
      border-color: var(--el-color-primary);
      &.is-active {
        background: var(--el-color-primary);
        color: var(--el-bg-color);
      }
      &:last-child {
        margin-right: 0;
      }
    }
    :deep(.v-tag.is-active .el-tag__close) {
      color: var(--el-bg-color);
    }
  }
  .fade-enter-active,
  .fade-leave-active {
    transition: all 1s ease-in-out;
  }
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
    transform: translateX(-1.25rem);
  }
}
</style>
