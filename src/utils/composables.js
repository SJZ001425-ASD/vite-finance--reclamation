/**
 * 防抖函数
 * 高频操作后延迟执行，重复触发则重置计时
 * 适用于搜索输入、窗口resize等场景，避免操作过于频繁
 * @param {Function}[fn]-目标执行函数
 * @param {Number}[delay]-延迟时间ms，默认500ms
 * @param {Boolean}[immediate]-是否立即执行（首次触发不延迟），默认false
 */
export const useDebounce = (fn, delay = 500, immediate = false) => {
  let timer = null; // 闭包保存定时器
  return (...args) => {
    // 重复触发时清除之前的定时器
    clearTimeout(timer);
    // 立即执行模式：首次触发且无定时器时，直接执行函数
    if (immediate && !timer) fn.apply(this, args);
    // 延迟执行逻辑：无论是否立即执行，后续触发均延迟
    timer = setTimeout(() => {
      // 延迟后执行目标函数
      if (!immediate) fn.apply(this, args);
      // 执行后清空定时器，确保下次首次触发能进入立即执行判断
      timer = null;
    }, delay);
  };
};
/**
 * 节流函数
 * 高频操作中固定间隔执行一次，避免密集触发
 * 适用于滚动加载、按钮点击防重复提交等场景，保证操作有稳定的执行频率
 * @param {Function}[fn]-目标执行函数
 * @param {Number}[delay]-延迟时间ms，默认500ms
 */
export const useThrottle = (fn, interval = 500) => {
  // 闭包保存上次执行的时间
  let lastTime = 0;
  return (...args) => {
    const now = Date.now();
    // 距离上次执行时间 >= 间隔，才执行函数
    if (now - lastTime >= interval) {
      fn.apply(this, args);
      // 更新上次执行时间
      lastTime = now;
    }
  };
};
/**
 * 将树形数据平铺为一维数组
 * @param {Array} [tree]-树形数据数组
 * @param {string} [childrenKey]-子节点属性名，默认'children'
 * @returns {Array} 平铺后的一维数组
 */
export const flattenTree = (tree, childrenKey = "children") => {
  // 初始化结果数组
  const result = [];
  // 递归处理每个节点
  function traverse(node) {
    // 将当前节点添加到结果数组
    result.push(node);
    // 如果有子节点，递归处理
    if (
      node[childrenKey] &&
      Array.isArray(node[childrenKey]) &&
      node[childrenKey].length > 0
    ) {
      node[childrenKey].forEach((child) => traverse(child));
    }
  }
  // 遍历顶层节点
  tree.forEach((node) => traverse(node));
  return result;
};
/**
 * @description 将树形数据平铺为一维数组 保留层级信息
 * @param {Array} [tree]-树形数据
 * @param {String} [childrenKey]-children
 * @param {Number} [level]-层级
 * @param {String} [parentId]-父节点ID
 * @returns {Array} 平铺后的一维数组
 */
export const flattenTreeWithLevel = (
  tree,
  childrenKey = "children",
  level = 1,
  parentId = null
) => {
  const result = [];
  function traverse(node, currentLevel, currentParentId) {
    const nodeWithMeta = {
      ...node,
      level: currentLevel, // 层级（从1开始）
      parentId: currentParentId, // 父节点ID
    };
    result.push(nodeWithMeta);

    if (node[childrenKey] && Array.isArray(node[childrenKey])) {
      node[childrenKey].forEach((child) => {
        traverse(child, currentLevel + 1, node.id); // 子节点层级+1，父ID为当前节点ID
      });
    }
  }
  tree.forEach((node) => traverse(node, level, parentId));
  return result;
};
/**
 * @description 严格模式 纯对象判断
 * @param {Objec} [value]-{}类型
 * @returns {Boolean} 返回的true/false值
 */
export const isPlainObject = (value) => {
  // 调用 Object 原型的 toString 方法，返回 "[object Type]"
  return Object.prototype.toString.call(value) === "[object Object]";
};
