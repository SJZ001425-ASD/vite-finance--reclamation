import { createApp } from "vue";
import "./style.scss";
import App from "./App.vue";
// 导入第三方插件 npm install element-plus --save
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import "element-plus/theme-chalk/dark/css-vars.css"; // 关键：暗黑模式样式
// 如果您正在使用CDN引入，请删除下面一行。
import * as ElementPlusIconsVue from "@element-plus/icons-vue";
// 导入路由
import Router from "./router/index";
// 引入 Pinia 实例
import { createPinia } from "pinia";

const app = createApp(App);
const Pinia = createPinia();

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}
app.use(ElementPlus);
app.use(Router);
app.use(Pinia);
app.mount("#app");
