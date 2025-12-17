import axios from "axios";
import { ElMessage } from "element-plus";

const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // 从环境变量获取基础路径
  timeout: 5000,
  headers: {
    "Content-Type": "application/json;charset=utf-8",
    Authorization: "",
  },
  // 跨域凭证
  withCredentials: false,
});

service.interceptors.request.use(
  (config) => {
    // 1. 添加 token 认证（示例：从 localStorage 中获取）
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // 2. 可添加其他请求前处理（如加载动画）
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

service.interceptors.response.use(
  (response) => {
    const res = response.data;
    // 1. 处理业务错误（示例：后端约定 code 非 200 为错误）
    if (res.code !== 200) {
      ElMessage.error(res.msg || "操作失败");
      return Promise.reject(res);
    }
    // 2. 成功时直接返回数据体
    return res;
  },
  (error) => {
    // 2. 处理 HTTP 错误（如网络错误、404、500 等）
    if (error.response) {
      const status = error.response.status;
      switch (status) {
        case 400:
          error.message = "错误请求";
          break;
        case 401:
          ElMessage.error("token失效，请重新登录");
          // 可在此处跳转登录页
          break;
        case 403:
          error.message = "拒绝访问";
          break;
        case 404:
          error.message = "请求错误，未找到该资源";
          break;
        case 405:
          error.message = "请求方法未允许";
          break;
        case 408:
          error.message = "请求超时";
          break;
        case 500:
          ElMessage.error("服务器内部错误");
          break;
        case 501:
          error.message = "网络未实现";
          break;
        case 502:
          error.message = "网络错误";
          break;
        case 503:
          error.message = "服务不可用";
          break;
        case 504:
          error.message = "网络错误";
          break;
        case 505:
          error.message = "http版本不支持该请求";
          break;
        default:
          ElMessage.error(`请求失败：${status}`);
      }
    } else {
      // 超时处理
      if (JSON.stringify(error).includes("timeout")) {
        ElMessage.error("服务器响应超时，请刷新当前页面！");
      }
    }
    return Promise.reject(error);
  }
);

const http = {
  get: function (url, params) {
    return new Promise((resolve, reject) => {
      service
        .get(url, params)
        .then((res) => {
          resolve(res);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  post: function (url, params) {
    return new Promise((resolve, reject) => {
      service
        .post(url, JSON.stringify(params))
        .then((res) => {
          resolve(res);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
};

export default { http };
