export default [
  {
    url: "/api/menu/list",
    method: "post",
    response: ({ body }) => {
      // const { userName, role } = body;
      return {
        code: 200,
        msg: "success",
        data: [
          {
            path: "/dashboard",
            name: "Dashboard",
            label: "视图总纲",
            icon: "HomeFilled",
            url: "dashboard",
          },
          {
            path: "/smartReport",
            name: "smartReport",
            label: "智能报表",
            icon: "Grid",
            url: "Grid",
          },
          {
            path: "/intelligentReport",
            name: "IntelligentReport",
            label: "智能报告",
            icon: "Management",
            url: "Management",
            children: [],
          },
          {
            path: "/dataCenter",
            name: "dataCenter",
            label: "数据中心",
            icon: "Histogram",
            url: "Histogram",
            children: [],
          },
          {
            path: "/tools",
            name: "tools",
            label: "系统设置",
            icon: "Tools",
            children: [
              {
                path: "/pictureTools",
                name: "pictureTools",
                label: "图片设置",
                icon: "",
                url: "PictureTools",
              },
              {
                path: "/loginTools",
                name: "loginTools",
                label: "登录设置",
                icon: "",
                url: "loginTools",
              },
              {
                path: "/themeTools",
                name: "themeTools",
                label: "主题设置",
                icon: "",
                url: "themeTools",
              },
            ],
          },
        ],
      };
    },
  },
];
