import ajax from "@/axios/index";

const { post } = ajax.http;

// 菜单数据
export const ajaxMenuListApi = (params = {}) => post("/api/menu/list", params);
