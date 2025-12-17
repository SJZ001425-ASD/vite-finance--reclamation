export default [
  // 登录接口
  {
    url: "/api/user/login", // 请求路径
    method: "post", // 请求方法
    response: ({ body }) => {
      // body 是请求体参数
      const { username, password } = body;

      // 模拟验证逻辑
      if (username === "admin" && password === "123456") {
        return {
          code: 200,
          msg: "登录成功",
          data: {
            token: "mock-token-123456",
            userInfo: {
              id: 1,
              username: "admin",
              role: "超级管理员",
            },
          },
        };
      } else {
        return {
          code: 401,
          msg: "用户名或密码错误",
          data: null,
        };
      }
    },
  },
  // 获取用户列表接口
  {
    url: "/api/user/list",
    method: "get",
    response: ({ query }) => {
      // query 是 URL 查询参数
      const { page = 1, size = 10 } = query;

      // 模拟分页数据
      const total = 50;
      const list = Array.from({ length: Number(size) }, (_, i) => ({
        id: (Number(page) - 1) * Number(size) + i + 1,
        username: `user-${i + 1}`,
        email: `user-${i + 1}@example.com`,
        status: Math.random() > 0.5 ? "active" : "inactive",
      }));

      return {
        code: 200,
        msg: "success",
        data: {
          total,
          list,
          page: Number(page),
          size: Number(size),
        },
      };
    },
  },
  //
  {
    url: "/api/user/logout",
    type: "post",
    response: (_) => {
      return {
        code: 2000,
        data: "success",
      };
    },
  },
];
