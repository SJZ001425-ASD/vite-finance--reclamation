<template>
  <div></div>
</template>

<script setup>
import { onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";

// 获取路由实例和当前路由信息
const router = useRouter();
const route = useRoute();

onMounted(() => {
  const { params, query } = route;
  const { path } = params;
  // 执行路由替换（重定向）
  router.replace({
    path: `/${path}`, // 拼接目标路径
    query, // 携带原查询参数
  });
});
</script>
