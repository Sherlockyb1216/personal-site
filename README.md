# 杨波 · 个人主页

个人主页与作品集，v2 版本：Vite + React + 原生 CSS。

线上地址：https://sherlockyb1216.github.io/personal-site/

## 本地开发

```bash
npm install
npm run dev
```

打开终端给出的地址（http://localhost:5173/personal-site/）。改动 `src/` 下的文件，浏览器会热更新。

## 构建与预览

```bash
npm run build     # 产物在 dist/
npm run preview   # 用构建产物起一个本地服务器
```

`npm run build` 之后**不能**直接双击 `dist/index.html`：v2 改成 Vite 打包 + React 渲染，资源路径带 `/personal-site/` 前缀，必须通过 HTTP 服务器访问。

## 测试

```bash
npm test          # 跑一次
npm run test:watch
```

目前只测导航菜单（`src/components/Header.test.jsx`）。

## 目录

```
index.html                 Vite 入口，只有 <div id="root">
src/main.jsx               React 挂载 + 引入样式
src/App.jsx                页面结构
src/components/            Header / Hero / Section / Projects / ProjectCard / Skills / Contact / Footer
src/data/                  导航、项目、技能的文案数据
src/style.css              全部样式（从 v1 原样迁移）
.github/workflows/deploy.yml  push 到 main 后自动测试、构建、发布到 Pages
```

## 部署

推送到 `main` 分支后，GitHub Actions 自动执行 `npm ci → npm test → npm run build`，再把 `dist/` 发布到 GitHub Pages。

仓库 Settings → Pages 的 Source 需设为 **GitHub Actions**。

## 已知取舍

- 不支持 `file://` 直接打开（需要本地服务器）。
- 关闭 JavaScript 时页面为空（React 客户端渲染）。
