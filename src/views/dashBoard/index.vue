<template>
  <v-framework>
    <el-scrollbar
      ref="scrollbarRef"
      height="300px"
      style="height: auto"
      always
      :distance="10"
      @end-reached="loadMore"
    >
      <div ref="innerRef">
        <p v-for="item in num" :key="item" class="scrollbar-demo-item">
          {{ item }}
        </p>
        <!-- 加载状态提示 -->
        <div class="loading-status" v-if="loading">
          <el-icon class="is-loading"><Loading /></el-icon>
          <span class="loading-text">加载中</span>
        </div>
        <div class="loading-status" v-if="finished">已加载全部数据</div>
        <div></div>
      </div>
    </el-scrollbar>
    <el-divider />
    <div class="v-image">
      <div class="a"></div>
      <div class="b"></div>
    </div>
    <div>123</div>
    <el-divider />
    <el-input
      v-model="inputValue"
      placeholder="Please input"
      @input="handleInput"
    />
    <el-divider />
    <el-statistic title="Total Transactions" :value="outputValue" />
    <el-statistic title="Total Transactions" :value="outputValue2" />
    <el-divider />
    <el-button type="primary" plain @click="handleClick">节流</el-button>
    <el-divider />
    <el-statistic title="Total Transactions" :value="outputValue" />
    <el-statistic title="Total Transactions" :value="outputValue2" />
  </v-framework>
</template>

<script setup>
import { ref, getCurrentInstance, onMounted } from "vue";
import { useTransition } from "@vueuse/core";
import { useDebounce, useThrottle } from "@/utils/composables";
import { throttle } from "lodash";
import vFramework from "@/components/framework";
const source = ref(0);
const outputValue = useTransition(source, {
  duration: 1500,
});
const outputValue2 = useTransition(source, {
  duration: 1500,
});
source.value = 172000;

const inputValue = ref("");

const paths = ref("http://192.168.0.100:8000/");

// 获取当前 Vue 实例
const instance = getCurrentInstance();
// 从实例中解构 $message
const { $message } = instance.appContext.config.globalProperties;
const handleInput = useDebounce((e) => {
  $message(e);
}, 1000);
const handleClick = useDebounce(
  () => {
    $message(inputValue.value || "触发了");
  },
  1000,
  true
);

const num = ref(10);
const loading = ref(false);
const finished = ref(false);
const loadMore = (direction) => {
  if (direction === "bottom" && !loading.value && !finished.value)
    throttledLoadMore();
};
const throttledLoadMore = useThrottle(async () => await fetchData(), 1000);
const fetchData = async () => {
  loading.value = true;
  try {
    const res = await new Promise((resovle) => {
      setTimeout(() => {
        const newData = 10;
        resovle({ code: 200, data: newData });
      }, 1500);
    });
    if (res.code === 200) {
      if (num.value < 30) {
        num.value += res.data;
        loading.value = false;
      } else {
        finished.value = true;
      }
    }
  } catch (error) {
    console.error("加载数据失败：", error);
  } finally {
    loading.value = false; // 关闭加载中状态
  }
};
// const loadMore = useThrottle((direction) => {
//   if (direction === "bottom") num.value += 10;
// }, 1000);

onMounted(() => {
  // ....
});
</script>

<style scoped lang="scss">
$img2: "https://picsum.photos/id/10/1920/1080";

$img1: "https://picsum.photos/id/20/1920/1080";

$count: 360;
.scrollbar-demo-item {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  margin: 10px;
  text-align: center;
  border-radius: 4px;
  background: var(--el-color-primary-light-9);
  color: var(--el-color-primary);
  transition: color 0.5s;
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
.el-slider {
  margin-top: 20px;
}
.loading-status {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--el-color-primary);
  font-size: 0.875rem;
}
.loading-text {
  display: inline-block;
  position: relative;
  padding-left: 0.25rem;
  &::after {
    content: "";
    position: absolute;
    top: 0%;
    bottom: 0;
    padding-left: 0.5rem;
    animation: dot 1s infinite steps(3, start);
  }
}
.v-image {
  width: 440px;
  height: 340px;
  position: relative;
  margin: 0 auto;
}
.a {
  background: url("https://picsum.photos/id/20/1920/1080");
  background-size: cover;
  height: -webkit-fill-available;
  position: absolute;
  top: 0;
  left: 0;
  width: -webkit-fill-available;
  background-repeat: repeat;
  /* 可选：调整图片大小适应平铺区域 */
  background-size: 100% 100%; /* 每张图片的宽高 */
  object-fit: cover;
}

.b {
  background: url("https://picsum.photos/id/10/1920/1080");
  background-size: cover;
  -webkit-mask-image: linear-gradient(0, black 40%, transparent 60%);
  mask-image: linear-gradient(0, black 40%, transparent 60%);
  -webkit-mask-image-position: 50% 50%;
  -webkit-animation: move 10s infinite;
  animation: move 10s infinite;
  height: -webkit-fill-available;
  background-repeat: repeat;
  /* 可选：调整图片大小适应平铺区域 */
  background-size: 100% 100%; /* 每张图片的宽高 */
  object-fit: cover;
}

@keyframes move {
  @for $i from 0 through $count {
    #{$i/$count * 100}% {
      -webkit-mask-image: linear-gradient(
        calc($i / $count) * 360deg,
        rgba(0, 0, 0, 1) 40%,
        transparent 60%
      );
    }
  }
}
@keyframes dot {
  33.33% {
    content: ".";
  }
  66.67% {
    content: "..";
  }
  100% {
    content: "...";
  }
}
</style>
