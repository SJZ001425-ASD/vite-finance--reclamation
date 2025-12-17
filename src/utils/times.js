/**
 * 获取包含前后几年的年份数组
 * @param {number} [before=5] - 当前年之前的年数
 * @param {number} [after=5] - 当前年之后的年数
 * @param {number} [currentYear=new Date().getFullYear()] - 基准年份，默认当前年
 * @returns {number[]} 年份数组（升序排列）
 */
export const getYearsData = (
  before = 5,
  after = 5,
  currentYear = new Date().getFullYear()
) => {
  const years = [];
  // 添加上几年
  for (let i = before; i > 0; i--) {
    years.push(currentYear - i);
  }
  // 添加当前年
  years.push(currentYear);
  // 添加后几年
  for (let i = 1; i <= after; i++) {
    years.push(currentYear + i);
  }
  // 返回
  return years.map((v) => {
    return {
      label: `${v}年`,
      value: v,
    };
  });
};
/**
 * @description 获取1-12月份数据
 * @returns {object[]}
 */
export const getMonthsDate = () => {
  const year = new Date().getFullYear();
  return Array.from({ length: 12 }, (_, i) => {
    const date = new Date(year, i, 1);
    const month = i + 1;
    // 格式化月份名为中文/英文（如 '一月'）
    const en = date.toLocaleString("en-CN", { month: "long" });
    const zh = date.toLocaleString("zh-CN", { month: "long" });
    return {
      en: en, // 英文
      zh: zh, // 中文
      value: month, // number类型1-12
      label: `${month}月`, // 字符串类型1-12月
      month: month.toString().padStart(2, "0"), // 补零 例如1 = 01
    };
  });
};
