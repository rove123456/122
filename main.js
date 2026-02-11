// 导入内置模块+自定义模块+第三方依赖
const os = require('os');
const { getWorkDir, calc } = require('./utils');
const axios = require('axios');

// 主执行函数
async function main() {
  console.log("===== Node.js 仓库执行成功 =====");
  console.log("Node.js 版本：", process.version);
  console.log("当前工作目录：", getWorkDir());
  console.log("简单计算：100+200 =", calc(100, 200));
  console.log("CPU 核心数：", os.cpus().length);
  
  // 演示第三方依赖（axios 请求示例）
  try {
    const res = await axios.get('https://httpbin.org/get');
    console.log("第三方依赖测试：HTTP 请求状态码 =", res.status);
  } catch (err) {
    console.log("HTTP 请求失败（仅演示，不影响核心执行）：", err.message);
  }
  console.log("===== 执行结束 =====");
}

// 执行主函数
main();
