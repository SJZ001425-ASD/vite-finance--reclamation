<template>
  <v-framework>
    <div class="v-container">
      <div v-for="i in 16" :key="i" :class="['v-item', `col-${i}`]">
        <p>{{ i }} - {{ text }}</p>
      </div>
    </div>
  </v-framework>
</template>

<script setup>
import vFramework from "@/components/framework";
import { ref } from "vue";
import { useRoute } from "vue-router";
const route = useRoute();
const text = ref(route.meta.title);
</script>

<style scoped lang="scss">
// 导入 math 模块（必须放在文件顶部）
@use "sass:math";
$count: 20;
$color: var(--el-text-color-primary);

*,
*::before,
*::after {
  box-sizing: border-box;
}

.v-container {
  // column-count: 4;
  // column-gap: 0.5rem;
  display: grid;
  gap: 1rem;
  padding: 0.5rem;
  background: var(--el-bg-color-page);
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
.v-item {
  position: relative;
  // margin-bottom: 0.5rem;
  break-inside: avoid;
  color: $color;
  border-radius: 0.5rem;
  box-shadow: var(--el-box-shadow-light);
  // background: var(--el-bg-color);
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(30deg, #ffcc00, deeppink, #9c27b0);
  animation: hueRotate 20s infinite alternate;
  z-index: 0;
  overflow: hidden;
  &::before {
    content: "";
    position: absolute;
    z-index: -2;
    left: -50%;
    top: -50%;
    width: 200%;
    height: 200%;
    // background-color: #1a232a;
    background-repeat: no-repeat;
    background-position: 0 0;
    background-image: conic-gradient(
      transparent,
      rgba(168, 239, 255, 1),
      transparent 30%
    );
    animation: rotate 4s linear infinite;
  }
  &::after {
    content: "";
    position: absolute;
    z-index: -1;
    left: 6px;
    top: 6px;
    width: calc(100% - 12px);
    height: calc(100% - 12px);
    background: #000;
    border-radius: 5px;
  }
  p {
    display: inline;
    font-family: "Lobster";
    font-size: 1rem;
    color: var(--el-color-primary);
    cursor: pointer;
    transition: 0.5s ease-in-out;
    &:hover {
      color: var(--el-bg-color);
      transform: scale(1.2);
      animation: orange 1.5s ease-in-out infinite alternate;
    }
  }
}
// 安全随机数：生成 1 到 $n 的随机整数（$n 必须 > 0）
@function safeRandom($n) {
  $range: math.max(math.floor($n), 1); // 强制转为正整数，兜底为 1
  @return math.random($range);
}
@function randomNum($max, $min: 0, $u: 1) {
  $range: $max - $min + 1;
  @return ($min + safeRandom($range)) * $u;
}
@function randomColor() {
  @return rgb(safeRandom(255), safeRandom(255), safeRandom(255));
}
// 生成 1~50 列的宽度（类似 Bootstrap 的 col-*）
@for $n from 1 through $count {
  .col-#{$n} {
    // background: randomColor();
    height: 200px; //randomNum(300, 50) + px;
    // &::after {
    //   content: "-#{$n}";
    // }
  }
}
@keyframes orange {
  to {
    text-shadow: 0 0 10px #fff, 0 0 20px #fff, 0 0 30px #fff, 0 0 40px $color,
      0 0 70px $color, 0 0 80px $color, 0 0 100px $color, 0 0 150px $color;
  }
  from {
    filter: brightness(110%);
    text-shadow: 0 0 5px #fff, 0 0 10px #fff, 0 0 15px #fff, 0 0 20px $color,
      0 0 35px $color, 0 0 40px $color, 0 0 50px $color, 0 0 75px $color;
  }
}
@keyframes hueRotate {
  100% {
    filter: hue-rotate(360deg);
  }
}
@keyframes rotate {
  100% {
    transform: rotate(1turn);
  }
}
</style>
