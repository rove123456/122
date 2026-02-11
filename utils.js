const path = require('path');

// 获取当前工作目录
function getWorkDir() {
  return path.resolve(__dirname);
}

// 简单计算函数
function calc(a, b) {
  return a + b;
}

// 导出模块
module.exports = { getWorkDir, calc };
