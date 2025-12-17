import { defineStore } from "pinia";
import { reactive, toRefs } from "vue";
import { ajaxMenuListApi } from "@/api";
import { flattenTreeWithLevel } from "@/utils/composables";
import { useRouter } from "vue-router";
// store Id
const useConfigStoreId = "configuration";
// 同意存储方法
const sessionFuncy = (state) => {
  sessionStorage.setItem(useConfigStoreId, JSON.stringify(state));
};

export const useConfigStore = defineStore(useConfigStoreId, () => {
  const router = useRouter();
  const state = reactive({
    // 是否水平折叠收起菜单（仅在 mode 为 vertical 时可用）展开fasle / 收起true
    isCollapse:
      JSON.parse(sessionStorage.getItem(useConfigStoreId))?.isCollapse ?? false,
    // 是否显示tags-view页 不显示fasle / 显示true
    isTagsView:
      JSON.parse(sessionStorage.getItem(useConfigStoreId))?.isTagsView ?? false,
    // 是否暗黑模式
    isDark:
      JSON.parse(sessionStorage.getItem(useConfigStoreId))?.isDark ?? false,
    // 主题颜色
    themeColor:
      JSON.parse(sessionStorage.getItem(useConfigStoreId))?.themeColor ??
      "#409eff",
    // 菜单索引
    defaultActive:
      JSON.parse(sessionStorage.getItem(useConfigStoreId))?.defaultActive ?? "",
    // 菜单数据
    menuList:
      JSON.parse(sessionStorage.getItem(useConfigStoreId))?.menuList ?? [],
    // tag-view数据
    visitedViews:
      JSON.parse(sessionStorage.getItem(useConfigStoreId))?.visitedViews ?? [],
    // 存储上一个菜单的路由信息
    prevMenuRoute:
      JSON.parse(sessionStorage.getItem(useConfigStoreId))?.prevMenuRoutePath ??
      "",
    // 存储当前菜单的路由信息
    currentMenuRoute:
      JSON.parse(sessionStorage.getItem(useConfigStoreId))?.currentMenuRoute ??
      "",
    // 年份
    yearValue: {
      label:
        JSON.parse(sessionStorage.getItem(useConfigStoreId))?.yearValue
          ?.label ?? `${new Date().getFullYear()}年`,
      value:
        JSON.parse(sessionStorage.getItem(useConfigStoreId))?.yearValue
          ?.value ?? new Date().getFullYear(),
    },
    // 月份
    monthValue: {
      label:
        JSON.parse(sessionStorage.getItem(useConfigStoreId))?.monthValue
          ?.label ?? `${new Date().getMonth() + 1}年`,
      value:
        JSON.parse(sessionStorage.getItem(useConfigStoreId))?.monthValue
          ?.value ?? new Date().getMonth() + 1,
    },
  });

  const {
    isCollapse,
    isTagsView,
    isDark,
    themeColor,
    yearValue,
    monthValue,
    menuList,
    visitedViews,
    prevMenuRoute,
    currentMenuRoute,
    defaultActive,
  } = toRefs(state);

  /**
   * @description 设置侧边栏展开/收起
   * @param {Boolean} [newValue]-true为收起，false为展开
   */
  const setIsCollapse = (newValue) => {
    isCollapse.value = newValue;
    sessionFuncy(state);
  };
  /**
   * @description 设置tag-view显示/隐藏
   * @param {Boolean} [newValue]-true为显示，false为隐藏
   */
  const setIsTagsView = (newValue) => {
    isTagsView.value = newValue;
    sessionFuncy(state);
  };
  /**
   * @description 设置暗黑模式
   * @param {Boolean}[newValue]-true为暗黑模式，false为白天模式
   */
  const setIsDark = (newValue) => {
    isDark.value = newValue;
    sessionFuncy(state);
  };
  /**
   * @description 设置主题色
   * @param {String} [newValue]-例如#409eff/rgb(255,255,255)......
   */
  const setThemeColor = (newValue) => {
    themeColor.value = newValue;
    sessionFuncy(state);
  };
  /**
   * @description 设置年份
   * @param {Object} [newObj]-{label:xx年,value:2025}
   */
  const setYear = (newObj) => {
    state.yearValue = newObj;
    sessionFuncy(state);
  };
  /**
   * @description 设置月份
   * @param {Object} [newObj]-{label:1月,value:1,month:01,en:英文,zh:中文}
   */
  const setMonth = (newObj) => {
    state.monthValue = newObj;
    sessionFuncy(state);
  };
  /**
   * @description 设置页面加载时默认激活菜单的index 点击的index
   * @param {String} [index]-例如："/dashboard"
   */
  const setDefaultActive = (index) => {
    defaultActive.value = index;
    sessionFuncy(state);
  };
  /**
   * @description 设置tags-views数据
   * @param {Array} [ary]-[menu菜单数据]
   */
  const setVisitedViews = (ary) => {
    visitedViews.value = ary;
    sessionFuncy(state);
  };
  /**
   * @description 更新路由 - 设置当前路由 上一个路由
   * @param {String} [path]-当前点击的路由路径
   */
  const updateMenuRoute = (path) => {
    const isMenuRoute = menuList.value.map((m) => m.path).includes(path);
    if (isMenuRoute) {
      prevMenuRoute.value = currentMenuRoute.value; // 上一个 = 之前的当前
      currentMenuRoute.value = path; // 当前 = 新路由
      sessionFuncy(state);
    }
  };
  /**
   * @description 手动回退到上一个菜单
   */
  const goBackToPrevMenu = () => {
    if (state.prevMenuRoute) {
      // 有记录：跳转到上一个菜单路由
      router.push(state.prevMenuRoute);
      currentMenuRoute.value = state.prevMenuRoute;
      prevMenuRoute.value = "";
      sessionFuncy(state);
    } else {
      // 无记录：默认回退（或跳转到首页）
      router.back() || router.push(state.menuList?.[0]?.path);
    }
  };
  /**
   * @description 菜单接口数据
   * @returns {Array}[data]
   */
  const getAjaxMenuListApi = () => {
    return new Promise((resolve, reject) => {
      ajaxMenuListApi()
        .then((res) => {
          const data = res?.data ?? [];
          menuList.value = data.length > 0 ? flattenTreeWithLevel(data) : [];
          resolve(data);
        })
        .catch((error) => {
          reject(error);
        });
    });
  };

  return {
    state,
    isCollapse,
    isTagsView,
    themeColor,
    prevMenuRoute,
    currentMenuRoute,
    yearValue,
    monthValue,
    setIsCollapse,
    setIsTagsView,
    setIsDark,
    setThemeColor,
    setYear,
    setMonth,
    setVisitedViews,
    setDefaultActive,
    updateMenuRoute,
    goBackToPrevMenu,
    getAjaxMenuListApi,
  };
});
