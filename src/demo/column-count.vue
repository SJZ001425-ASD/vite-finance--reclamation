<template>
  <div class="v-report">
    <div class="v-container">
      <div v-for="i in 50" :key="i" :class="['v-item', `col-${i}`]">
        {{ text }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRoute } from "vue-router";
const route = useRoute();
const text = ref(route.meta.title);
</script>

<style scoped lang="scss">
// 导入 math 模块（必须放在文件顶部）
@use "sass:math";
$count: 50;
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
.v-container {
  column-count: 4;
  column-gap: 0.5rem;
  padding-top: 0.5rem;
}
.v-item {
  position: relative;
  // width: 25%;
  margin-bottom: 1rem;
  break-inside: avoid;
  color: #fff;
}
// 生成 1~50 列的宽度（类似 Bootstrap 的 col-*）
@for $n from 1 through $count {
  .col-#{$n} {
    background: randomColor();
    height: randomNum(300, 50) + px;
    &::after {
      content: "#{$n}";
    }
  }
}
</style>
