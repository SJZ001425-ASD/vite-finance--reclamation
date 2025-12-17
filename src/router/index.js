import { createRouter, createWebHistory } from "_vue-router@4.5.1@vue-router";

// 引入进度条插件
import NProgress from "nprogress";
// 引入对应css样式
import "nprogress/nprogress.css";

import Layout from "@/components/layout/index.vue";

const routes = [
  // 刷新路由
  {
    path: "/redirect",
    component: Layout,
    hidden: true,
    children: [
      {
        path: "/redirect/:path(.*)",
        component: () => import("@/views/redirect/index"),
      },
    ],
  },
  // 默认首页
  {
    path: "/",
    component: Layout,
    redirect: "/dashboard",
    children: [
      {
        path: "dashboard",
        component: () => import("@/views/dashBoard/index.vue"),
        name: "Dashboard",
        meta: { title: "视图总纲", icon: "HomeFilled", affix: true },
      },
    ],
  },
  {
    path: "/",
    component: Layout,
    children: [
      {
        path: "smartReport",
        component: () => import("@/views/table/index.vue"),
        name: "SmartReport",
        meta: { title: "智能报表", icon: "Grid", affix: false },
      },
      {
        path: "intelligentReport",
        component: () => import("@/views/report/index.vue"),
        name: "IntelligentReport",
        meta: { title: "智能报告", icon: "Management", affix: false },
      },
      {
        path: "dataCenter",
        component: () => import("@/views/dataCenter/index.vue"),
        name: "DataCenter",
        meta: { title: "数据中心", icon: "Histogram", affix: false },
      },
    ],
  },
  // 404路由（必须放在最后）
  {
    // 匹配所有未定义的路径
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: import("@/views/errorPage/404.vue"),
  },
];

NProgress.configure({
  easing: "ease",
  speed: 500,
  showSpinner: false,
  minimum: 0.1,
  parent: "#app",
});

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL), // 传入基础路径
  routes,
});

router.beforeEach((to, from, next) => {
  // alert(import.meta.env.BASE_URL);
  NProgress.start();
  next();
});

router.afterEach(() => {
  NProgress.done();
});

export default router;
