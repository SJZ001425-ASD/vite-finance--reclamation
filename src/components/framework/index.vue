<template>
  <el-scrollbar
    class="v-scrollbar"
    v-if="isScroll"
    :wrap-style="state.scrollbarWrapStyle"
  >
    <slot></slot>
  </el-scrollbar>
  <div class="v-scrollbar-no" v-else>
    <div class="h100" :style="state.scrollbarWrapStyle">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
/**
 * import vFramework from "@/components/framework";
 * <v-framework></v-framework>
 */
import { reactive } from "vue";
const props = defineProps({
  isScroll: {
    type: Boolean,
    default: true,
  },
});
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
.v-scrollbar {
  padding: 0.5rem;
}
.v-scrollbar-no {
  padding: 0.5rem;
  box-sizing: border-box;
}
</style>
