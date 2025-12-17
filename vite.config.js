import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";
import { viteMockServe } from "vite-plugin-mock";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    viteMockServe({
      mockPath: "./src/mock", // Mock 文件存放路径
      enable: process.env.NODE_ENV === "development", // 开发环境启用 Mock
      watchFiles: true, // 监听 Mock 文件变化自动更新
      // 生产环境是否启用 Mock（默认 false，根据需求设置）
      // prodEnabled: true
    }),
  ],
  // 项目根目录（index.html 所在的位置）
  root: process.cwd(),
  // 项目部署的基础路径
  // 例如：如果项目部署在 https://example.com/my-app/，则 base 设为 '/my-app/'
  base: "/",
  // 开发服务器配置
  server: {
    host: "0.0.0.0", // 允许外部访问（如同一局域网内的设备）
    port: 10010, // 开发服务器端口
    open: false, // 启动后自动打开浏览器
    https: false, // 是否启用 HTTPS
    cors: true, // 允许跨域请求
    // 代理配置（解决开发环境跨域问题）
    proxy: {},
  },
  // 解析配置
  resolve: {
    // 路径别名配置
    alias: {
      "@": path.resolve(__dirname, "./src"), // 将 @ 指向 src 目录
    },
    // 导入时可省略的扩展名
    extensions: [".js", ".vue", ".json", ".ts"],
  },
  // CSS 配置
  css: {
    // 启用 CSS Modules
    modules: {
      // 配置 CSS Modules 行为
      scopeBehaviour: "local",
    },
    // 预处理器配置
    preprocessorOptions: {
      scss: {
        // 全局引入 scss 变量/混合器 @use "element-plus/theme-chalk/src/index.scss"
        additionalData: `@use "element-plus/theme-chalk/src/index.scss" as *;`,
      },
    },
  },
});
