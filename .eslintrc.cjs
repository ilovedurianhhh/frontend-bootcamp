/* .eslintrc.cjs */
module.exports = {
  // 让 ESLint 把当前目录当成根，别再往父级找了（避免污染）
  root: true,

  // 运行环境：浏览器 + Node（构建脚本） + ES2022 语法
  env: { browser: true, es2022: true, node: true },

  // 告诉 ESLint 用 TypeScript 解析器，这样 .ts/.tsx 才能被正确解析
  parser: "@typescript-eslint/parser",

  // 语法/模块设置：最新 ECMAScript，ES 模块
  parserOptions: { ecmaVersion: "latest", sourceType: "module" },

  // 启用的插件：TS 规则、React 规则、Hook 规则、导入排序
  plugins: ["@typescript-eslint", "react", "react-hooks", "simple-import-sort"],

  // 继承的规则集（由宽到严，最后的会覆盖前面的冲突部分）
  extends: [
    "eslint:recommended",                 // JS 基础最佳实践
    "plugin:react/recommended",           // React 常见问题
    "plugin:react-hooks/recommended",     // useEffect/useMemo 等依赖校验
    "plugin:@typescript-eslint/recommended", // TS 推荐规则（any、unused vars 等）
    "prettier"                            // 关闭与 Prettier 冲突的规则
  ],

  // 让 react 插件自动识别 React 版本（Vite 模板里不用手动写版本）
  settings: { react: { version: "detect" } },

  // 自定义规则（这里只放了“实用且不烦人”的几个）
  rules: {
    // Vite + React 18 不需要在每个文件里 import React
    "react/react-in-jsx-scope": "off",

    // 统一 import/export 顺序（提升可读性）
    "simple-import-sort/imports": "warn",
    "simple-import-sort/exports": "warn"
  }
};
