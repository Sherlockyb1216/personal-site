# 个人主页 v2（Vite + React）实施计划

> **给执行者的说明：** REQUIRED SUB-SKILL：用 superpowers:executing-plans（本会话内逐任务执行）或 superpowers:subagent-driven-development（每个任务换一个执行者 + 审查者）。本项目的默认方式：lead 与杨波结对——lead 写代码并逐步讲解，杨波负责看懂、在浏览器里验收、决定要不要改。步骤用 `- [ ]` 跟踪。

**目标：** 把已经上线的静态版（v1）用 Vite + React 重写：界面像素级不变，代码拆成组件与数据，交互改用 `useState`，构建产物通过 GitHub Actions 部署到同一个 GitHub Pages 地址。

**架构：** 仓库根目录就是 Vite 应用根目录。`index.html` 只留一个 `<div id="root">`，React 在 `src/main.jsx` 挂载 `<App />`；页面按区块拆成 8 个组件，内容抽到 `src/data/` 的三个模块；样式沿用 v1 的 `style.css`（原样迁到 `src/`，不改一个像素）。不使用路由库，仍是单页 + 锚点。

**技术栈：** Vite 8.4.0 / React 19.3.1 / JavaScript（ESM，不用 TypeScript）/ 原生 CSS / Vitest 5 + Testing Library（只测菜单交互）/ GitHub Actions + GitHub Pages。

**Spec：** `docs/superpowers/specs/2026-11-27-personal-site-design.md`（v1 设计文档，v2 不改视觉）；视觉与文案的唯一事实来源是线上 v1：https://sherlockyb1216.github.io/personal-site/ 与提交 `d558300` 的 `style.css` / `index.html`。

## 全局约束

- Node ≥ 22（本机 Node 24.16.0、npm 11.13.0，无需安装）。
- 部署在子路径 `/personal-site/`：`vite.config.js` 的 `base` 必须是 `'/personal-site/'`，否则线上资源 404。
- 视觉与 v1 完全一致：`--bg #f2efe9`、`--accent #d6402c`、`--radius 16px`、字号与间距、DOM 的 class 名全部保留；本次不重新设计。
- 不引入 CSS 框架、UI 组件库、路由库、在线字体。
- 只写 JavaScript，不写 TypeScript；不要求服务端。
- 无客户端路由；导航是 `#about` 这类锚点，靠 CSS `scroll-behavior: smooth` 平滑跳转。
- 仓库根目录即应用根目录；构建产物 `dist/` 不进 git。
- 每个任务结束提交一次，message 用中文写清改了什么。

## 结构约定（后续任务共用）

```
personal-site/
├─ index.html                 # Vite 入口，只有 <div id="root">
├─ package.json / package-lock.json
├─ vite.config.js             # base + react 插件 + vitest 配置
├─ .gitignore                 # node_modules/ dist/ preview/
├─ src/
│  ├─ main.jsx                # 挂载 App，import './style.css'
│  ├─ App.jsx                 # 组装所有区块
│  ├─ style.css               # 由根目录 style.css 原样迁入
│  ├─ components/
│  │  ├─ Header.jsx           # 吸顶导航 + 移动端菜单
│  │  ├─ Hero.jsx             # 首屏
│  │  ├─ Section.jsx          # 通用区块外壳（编号 + 标题）
│  │  ├─ Projects.jsx         # 项目网格
│  │  ├─ ProjectCard.jsx      # 单张项目卡
│  │  ├─ Skills.jsx           # 技能区
│  │  ├─ Contact.jsx          # 联系区
│  │  └─ Footer.jsx           # 页脚
│  ├─ data/
│  │  ├─ nav.js               # [{ label, href }]
│  │  ├─ projects.js          # 项目数组（见 Task 3 形状）
│  │  └─ skills.js            # [{ title, items }]
│  └─ test/
│     ├─ setup.js
│     └─ Header.test.jsx
└─ .github/workflows/deploy.yml
```

| 组件 / 模块 | 接口 | 职责 |
|---|---|---|
| `Header({ items })` | `items: {label, href}[]` | 渲染 `.site-header`；内部管理菜单开合 |
| `Hero()` | 无 | 渲染 `.hero` 首屏 |
| `Section({ id, num, title, children })` | `id/num/title: string` | 渲染 `.section.container` + `.sec-label` |
| `Projects({ items })` | `items: Project[]` | 渲染 `.projects-grid` |
| `ProjectCard({ project })` | `Project` | 渲染一张 `.project-card` |
| `Skills({ groups })` | `{title, items: string[]}[]` | 渲染 `.skills-grid` |
| `Contact()` | 无 | 渲染 `.contact-links`，常量 `EMAIL`、`GITHUB` |
| `Footer()` | 无 | 渲染 `.site-footer`，年份取当前年 |

`Project` 形状（Task 3 起使用，后续不得改字段名）：

```js
{
  id: 'huatuo',            // 稳定唯一 id
  title: '华佗智诊 · 医疗问答平台',
  featured: true,          // true → 加 project-card--featured 与 card-index
  index: '01',             // 只有 featured 用
  desc: '一句话描述',       // 无 detail 时显示
  detail: [                // 可选；有则渲染「问题/做法/结果」三行
    { k: '问题', v: '……' },
  ],
  tags: ['PyTorch', 'LoRA'],
  year: '2026',
  link: null,              // 可选；有则卡片底部渲染 <a class="card-more">
}
```

## Review Focus（最可能出问题、但没人会主动测的五件事）

1. **子路径资源 404**：`base` 配错或写成绝对路径 `/assets/...` 时，线上页面空白、控制台 404 → Task 1 用 `build` + `preview` 检查网络面板，Task 6 线上再查一次。
2. **移动端菜单**：点链接后菜单不收起、`aria-expanded` 与视觉状态不同步、桌面宽度残留 `is-open` 导致导航错位 → Task 5 的四条测试。
3. **视觉回归**：迁移后某个区块字号/间距/圆角/阴影和 v1 不一致（典型是 `.container` 套错层、`<p>` 被替换成 `<div>`）→ Task 2/3/4 每步与线上并排比对。
4. **不再支持 file:// 与关闭 JS**：React 需要构建产物与 JS 才能渲染，这是 v2 的已知取舍；README 必须写清「v2 起本地开发用 `npm run dev`，双击 index.html 不再可用」。
5. **误提交 `node_modules/` 或 `dist/`**：`.gitignore` 在 Task 1 就位，每个任务提交前 `git status` 只应出现预期文件。

---

### Task 1：Vite + React 脚手架

**Files：**
- Create: `package.json`、`vite.config.js`、`index.html`、`src/main.jsx`、`src/App.jsx`、`.gitignore`
- Delete: 无（旧文件先留着，Task 2 起逐个替换）

**Interfaces：**
- Produces：`npm run dev`（5173）、`npm run build`（dist/）、`npm run preview`（4173）；`base` 常量；`App` 占位组件。

- [ ] **Step 1：确认现有仓库干净**

Run: `cd D:\MyProject\personal-site && git status --short`
Expected: 无输出（`preview/` 已被忽略）。

- [ ] **Step 2：写 `package.json`**

```json
{
  "name": "personal-site",
  "private": true,
  "version": "2.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "react": "19.3.1",
    "react-dom": "19.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "6.3.0",
    "vite": "8.4.0"
  }
}
```

- [ ] **Step 3：写 `vite.config.js`**

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/personal-site/',
  plugins: [react()],
});
```

- [ ] **Step 4：写入口 `index.html`（覆盖旧的静态页）**

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>杨波 · 大模型应用开发</title>
    <meta name="description" content="杨波的个人主页与作品集：大模型应用开发、RAG、AI 后端。" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 5：写 `src/main.jsx` 与 `src/App.jsx` 占位**

`main.jsx`：

```jsx
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(<App />);
```

`App.jsx` 先只返回一行占位文字：

```jsx
export default function App() {
  return <p>v2 已启动</p>;
}
```

- [ ] **Step 6：写 `.gitignore`**

内容在原有 `preview/` 基础上加两行：

```
node_modules/
dist/
preview/
```

- [ ] **Step 7：安装依赖**

Run: `npm install`
Expected：生成 `package-lock.json`，`node_modules/` 出现；无报错。

- [ ] **Step 8：验证 dev 与 build**

Run: `npm run dev` → 打开 `http://localhost:5173/personal-site/`，页面显示「v2 已启动」。
Run: `npm run build` → 生成 `dist/`；`npm run preview` 打开 `http://localhost:4173/personal-site/` 同样显示占位文字。
Expected：两个地址都能打开，控制台无报错；`dist/index.html` 里资源路径以 `/personal-site/` 开头。

- [ ] **Step 9：提交**

```bash
git add package.json package-lock.json vite.config.js index.html src .gitignore
git commit -m "build: 初始化 Vite + React 脚手架"
```

**讲解点：** `base` 为什么必须是子路径；`npm run dev` 与 `npm run build` 的区别；`dist/` 为什么不能提交。

---

### Task 2：样式迁移 + Header / Hero / Section

**Files：**
- Create: `src/style.css`（`git mv style.css src/style.css`，内容不改）、`src/components/Header.jsx`、`src/components/Hero.jsx`、`src/components/Section.jsx`、`src/data/nav.js`
- Modify: `src/main.jsx`（引入样式）、`src/App.jsx`
- Delete: 根目录 `style.css`（移动后）

**Interfaces：**
- Consumes：Task 1 的挂载点。
- Produces：`Header`、`Hero`、`Section`、`navItems`；App 渲染 `Header + Hero + 一个 Section（关于）`。

- [ ] **Step 1：迁移样式文件**

```bash
git mv style.css src/style.css
```

`src/main.jsx` 顶部加：`import './style.css';`。**不改 CSS 内容**。

- [ ] **Step 2：写 `src/data/nav.js`**

```js
export const navItems = [
  { label: '关于', href: '#about' },
  { label: '项目', href: '#projects' },
  { label: '技能', href: '#skills' },
  { label: '联系', href: '#contact' },
];
```

- [ ] **Step 3：写 `Header.jsx`（本任务先静态）**

结构必须与 v1 一致：`<header class="site-header">` → `<div class="container header-inner">` → `<a class="logo" href="#top">杨波</a>` + `<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">菜单</button>` + `<nav id="site-nav" class="site-nav" aria-label="主导航">` 内渲染 `items`。本任务按钮无 onClick（Task 5 再加）。

- [ ] **Step 4：写 `Hero.jsx`**

`<section id="top" class="hero container">` 内含：`.eyebrow`「大模型应用开发 / AIGC」、`h1` 用 `<>你好，<br />我是杨波</>`、`.tagline`、`.hero-actions` 两个按钮（`.button` → `#projects`，`.button.button-ghost` → `#contact`）。文案照抄 v1。

- [ ] **Step 5：写 `Section.jsx`**

```jsx
export default function Section({ id, num, title, children }) {
  return (
    <section id={id} className="section container">
      <div className="sec-label">
        <span className="num">{num}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}
```

- [ ] **Step 6：组装 `App.jsx`**

```jsx
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Section from './components/Section.jsx';
import { navItems } from './data/nav.js';

export default function App() {
  return (
    <>
      <Header items={navItems} />
      <main>
        <Hero />
        <Section id="about" num="01" title="关于">
          <p className="about-text">数学本科，转向大模型应用开发。做过两个端到端项目：医疗问答的 LoRA 微调与安全拒答、多模态语音交互中台。关注方向：RAG 的工程化、推理成本、评测。</p>
        </Section>
      </main>
    </>
  );
}
```

- [ ] **Step 7：验证视觉**

`npm run dev`，与线上 v1 并排比对：导航高度 76px、首屏字号 `clamp(46px, 7.4vw, 96px)`、eyebrow 朱红 14px、按钮圆角 12px、`.hero` 上下留白 140/120、正文行宽一致。
Expected：只有「关于」以下内容缺失，其余与线上一致；无横向滚动条。

- [ ] **Step 8：提交**

```bash
git add -A
git commit -m "refactor: 迁入样式并拆出 Header/Hero/Section"
```

**讲解点：** 组件与 HTML 的对应关系；为什么 class 名一个都不能改（CSS 是按 class 选择的）；`children` 怎么让 Section 变成通用外壳。

---

### Task 3：项目区组件化

**Files：**
- Create: `src/data/projects.js`、`src/components/Projects.jsx`、`src/components/ProjectCard.jsx`
- Modify: `src/App.jsx`（在「关于」后加项目区块）

**Interfaces：**
- Consumes：`Section`、`Project` 形状（见结构约定）。
- Produces：`projects` 数组；卡片 DOM 与 v1 完全一致。

- [ ] **Step 1：写 `src/data/projects.js`**

三条数据（文案照抄 v1，一个字都不改）：
1. `id: 'huatuo'`，`featured: true`，`index: '01'`，`title: '华佗智诊 · 医疗问答平台'`，`detail` 三条：问题「通用模型答医疗问题术语不专业、格式散，急重症又缺安全边界。」/ 做法「Qwen2.5-7B 用 LoRA 在 1.8 万条清洗数据上微调，vLLM 部署，Flask 流式接口，关键词与置信度双重拒答。」/ 结果「高风险召回 48/52（92%），常规咨询误伤 0，评测一条命令复跑。」，`tags: ['PyTorch','LoRA','vLLM','Flask']`，`year: '2026'`。
2. `id: 'xiaozhi'`，`title: '小智 · 多模态语音中台'`，`desc: '语音问答 API：规则分流 + DeepSeek 兜底，TTS 输出，TTS 失败自动降级为纯文本。'`，`tags: ['FastAPI','DeepSeek','RAG']`，`year: '2026'`。
3. `id: 'more'`，`title: '更多项目'`，`desc: '代码、实验与后续实践都在 GitHub。'`，`link: { href: 'https://github.com/Sherlockyb1216', label: 'github.com/Sherlockyb1216 →' }`。

- [ ] **Step 2：写 `ProjectCard.jsx`**

渲染规则（DOM 与 v1 对齐）：
- `<article className={"project-card" + (featured ? " project-card--featured" : "")}>`
- 若 `featured`：先渲染 `<div className="card-index">{index}</div>`。
- 标题 `<h3 className="card-title">`。
- 若 `detail`：`<p className="card-desc card-desc--detail">`，每条 `{detail.map(d => <Fragment key={d.k}><span className="desc-k">{d.k}</span>{d.v}<br /></Fragment>)}`；否则渲染 `desc`。
- 卡片底部 `.card-foot`：有 `link` 时只渲染 `<a className="card-more" href={link.href}>{link.label}</a>`；否则渲染 `.card-tags`（每个 tag 一个 `<span>`）与 `.card-year`。

- [ ] **Step 3：写 `Projects.jsx`**

```jsx
import ProjectCard from './ProjectCard.jsx';

export default function Projects({ items }) {
  return (
    <div className="projects-grid">
      {items.map((p) => <ProjectCard key={p.id} project={p} />)}
    </div>
  );
}
```

- [ ] **Step 4：接入 `App.jsx`**

在「关于」Section 后加：

```jsx
<Section id="projects" num="02" title="精选项目">
  <Projects items={projects} />
</Section>
```

- [ ] **Step 5：验证**

`npm run dev` 与线上比对：第一张卡跨两列两行、红色 `01` 84px、三行「问题/做法/结果」、四个技术标签、第二三张卡在右列，第三张只有 GitHub 链接。
Expected：位置、字号、间距与线上一致；窗口拉到 500px 宽时三张卡单列。

- [ ] **Step 6：提交**

```bash
git add -A
git commit -m "feat: 项目区改为数据驱动组件"
```

**讲解点：** 为什么用 `map` + `key`；数据与视图分离的好处（改项目不用碰 JSX）；`featured` 这种布尔 prop 怎么影响 class。

---

### Task 4：技能 / 联系 / 页脚

**Files：**
- Create: `src/data/skills.js`、`src/components/Skills.jsx`、`src/components/Contact.jsx`、`src/components/Footer.jsx`
- Modify: `src/App.jsx`
- Delete: 根目录 `script.js`（逻辑已由 Task 5 接管；本任务先删，确认页面不依赖它）

**Interfaces：**
- Consumes：`Section`。
- Produces：`skillGroups`；`Contact` 内常量 `EMAIL = '2581570429@qq.com'`、`GITHUB = 'https://github.com/Sherlockyb1216'`。

- [ ] **Step 1：写 `src/data/skills.js`**

四组，文案照抄 v1：大模型与微调 / AI 应用 / 后端 / 工具；每组 `items` 两条（如 `['PyTorch / LoRA', 'LLaMA-Factory']`）。

- [ ] **Step 2：写 `Skills.jsx`**

`.skills-grid` → 每组 `<div className="skill-group"><h3>…</h3><ul>{items.map(i => <li key={i}>{i}</li>)}</ul></div>`。

- [ ] **Step 3：写 `Contact.jsx` 与 `Footer.jsx`**

Contact 用 `Section id="contact" num="04" title="联系"`，内含 `.contact-text`、`.contact-links` → `.contact-mail`（`mailto:${EMAIL}`）与 `.contact-gh`（`GITHUB`，显示文本去掉 `https://`）。
Footer：`<footer className="site-footer"><div className="container"><p>© {new Date().getFullYear()} 杨波</p></div></footer>`。

- [ ] **Step 4：接入 `App.jsx` 并删除 `script.js`**

Run: `git rm script.js`
Expected：页面年份仍显示 2026，说明没有依赖旧脚本。

- [ ] **Step 5：验证**

整页与线上逐段比对：技能四栏细线、联系方式大字邮箱 + 小字 GitHub、页脚位置。
Expected：与线上一致；DevTools 控制台无 404（此时 `index.html` 里已没有 `script.js` 引用）。

- [ ] **Step 6：提交**

```bash
git add -A
git commit -m "feat: 技能/联系/页脚组件化，移除旧脚本"
```

---

### Task 5：菜单交互 + 单元测试（TDD）

**Files：**
- Modify: `src/components/Header.jsx`、`vite.config.js`（加 test 配置）、`package.json`（加测试依赖）
- Create: `src/test/setup.js`、`src/test/Header.test.jsx`

**Interfaces：**
- Consumes：`Header({ items })`。
- Produces：菜单开合行为——点击切换、点链接收起、`Escape` 收起、`aria-expanded` 同步、按钮文字在「菜单 / 关闭」间切换。

- [ ] **Step 1：安装测试依赖**

Run: `npm install -D vitest@5.1.2 jsdom @testing-library/react@16.3.3 @testing-library/user-event @testing-library/jest-dom`
Expected：`package.json` devDependencies 增加这五项。

- [ ] **Step 2：配置 `vite.config.js` 的 test 段**

```js
export default defineConfig({
  base: '/personal-site/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
});
```

`src/test/setup.js`：`import '@testing-library/jest-dom/vitest';`

- [ ] **Step 3：先写会失败的测试 `src/test/Header.test.jsx`**

```jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import Header from '../components/Header.jsx';
import { navItems } from '../data/nav.js';

describe('Header 菜单', () => {
  it('初始收起，aria-expanded=false', () => {
    render(<Header items={navItems} />);
    expect(screen.getByRole('button', { name: '菜单' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('点击后展开，按钮显示关闭', async () => {
    const user = userEvent.setup();
    render(<Header items={navItems} />);
    await user.click(screen.getByRole('button', { name: '菜单' }));
    expect(screen.getByRole('button', { name: '关闭' })).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById('site-nav')).toHaveClass('is-open');
  });

  it('点击导航链接后收起', async () => {
    const user = userEvent.setup();
    render(<Header items={navItems} />);
    await user.click(screen.getByRole('button', { name: '菜单' }));
    await user.click(screen.getByRole('link', { name: '项目' }));
    expect(screen.getByRole('button', { name: '菜单' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('按 Escape 收起', async () => {
    const user = userEvent.setup();
    render(<Header items={navItems} />);
    await user.click(screen.getByRole('button', { name: '菜单' }));
    await user.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: '菜单' })).toHaveAttribute('aria-expanded', 'false');
  });
});
```

- [ ] **Step 4：运行测试确认失败**

Run: `npm test`
Expected：第 2、3、4 条 FAIL（按钮没有 onClick、没有 `is-open`），第 1 条 PASS。

- [ ] **Step 5：实现 Header 交互**

`useState(false)` 存 `open`；按钮 `onClick={() => setOpen(o => !o)}`、`aria-expanded={open}`、文字 `open ? '关闭' : '菜单'`；`nav` 的 className 为 `` `site-nav${open ? ' is-open' : ''}` ``；nav 内每个链接 `onClick={() => setOpen(false)}`；`useEffect` 监听 `keydown`，`key === 'Escape'` 时 `setOpen(false)`，卸载时移除监听。

- [ ] **Step 6：运行测试确认通过**

Run: `npm test`
Expected：4 条全部 PASS。

- [ ] **Step 7：手机端目视验收**

`npm run dev`，DevTools 设 500px 宽：点「菜单」展开、再点「关闭」收起、点「项目」跳到项目区且菜单自动收起；键盘 `Escape` 也能收起。

- [ ] **Step 8：提交**

```bash
git add -A
git commit -m "feat: 菜单交互改为 React 状态并补单元测试"
```

**讲解点：** 受控状态与 UI 的同步；`useEffect` 的清理函数为什么必须写；测试先红后绿的 TDD 节奏。

---

### Task 6：构建、部署与收尾

**Files：**
- Create: `.github/workflows/deploy.yml`
- Modify: `README.md`
- Delete: 无（旧静态文件已在 Task 2/4 清掉；`index.html` 已是 Vite 入口）

**Interfaces：**
- Produces：push 到 `main` 自动构建并发布到 https://sherlockyb1216.github.io/personal-site/ 。

- [ ] **Step 1：写部署工作流 `.github/workflows/deploy.yml`**

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **Step 2：本地全量验证**

Run: `npm test` → 4 条 PASS。
Run: `npm run build` → 成功；检查 `dist/index.html` 资源前缀是 `/personal-site/`。
Run: `npm run preview` → 逐段与线上 v1 比对，无差异。

- [ ] **Step 3：更新 `README.md`**

写清：技术栈（Vite + React）、本地命令（`npm install` / `npm run dev` / `npm test` / `npm run build`）、部署方式（push 到 main 自动发布）、**已知取舍**：v2 起不再支持双击 `index.html` 打开，也不再支持关闭 JS 阅读。

- [ ] **Step 4：提交并推送**

```bash
git add -A
git commit -m "build: 改用 GitHub Actions 部署 Pages，更新 README"
git push origin main
```

- [ ] **Step 5：把 Pages Source 改为 GitHub Actions**

GitHub 仓库 Settings → Pages → Build and deployment → Source 选「GitHub Actions」（原来是 Deploy from a branch）。

- [ ] **Step 6：验证线上**

等 Actions 的 deploy 任务变绿（约 1–2 分钟），打开 https://sherlockyb1216.github.io/personal-site/ ：
- 页面与本地一致；
- DevTools Network 里 `assets/*.js`、`assets/*.css` 都是 200，路径含 `/personal-site/`；
- 手机浏览器打开，菜单可开合，锚点跳转正常；
- 刷新后仍在当前页（无路由，属预期）。

若 404：先查 `vite.config.js` 的 `base`，再查 Pages Source 是否已切到 Actions。

- [ ] **Step 7：收尾**

`git status` 干净；线上地址记进 README。

---

## 自检记录

- **Spec 覆盖**：v1 的五个区块（首屏/关于/项目/技能/联系）+ 页脚在 Task 2–4 全部组件化；响应式、锚点、吸顶导航靠「样式原样迁移 + DOM 结构一致」保持，Task 2/3/4 的比对步骤覆盖；菜单交互与年份在 Task 5；部署在 Task 6。
- **Review Focus 对应**：① 子路径 → Task 1 Step 8、Task 6 Step 6；② 菜单 → Task 5 Step 3/6；③ 视觉回归 → Task 2/3/4 的比对；④ file:// 与无 JS → Task 6 Step 3 写入 README；⑤ node_modules/dist → Task 1 Step 6/9 与每任务 `git status`。
- **类型/命名一致性**：`Project` 字段（id/title/featured/index/desc/detail/tags/year/link）在 Task 3 定义后 Task 4–6 未再变更；组件名与文件名一一对应；`navItems`、`projects`、`skillGroups` 三个导出名在 App 中一致。
- **比例**：计划以接口、断言与配置为主，组件内部实现留给执行者；未写组件函数体（除 `Section`、`Projects` 这类无分支的骨架）。

## 已知取舍（写进 README）

- v2 需要 Node 与构建步骤；双击 `index.html` 不再可用，关闭 JS 页面为空。
- 不引入 TypeScript：v2 目标是理解 React 与工具链，类型系统留作 v3 选项。
- 不引入路由与状态库：单页锚点足够，避免过早抽象。
