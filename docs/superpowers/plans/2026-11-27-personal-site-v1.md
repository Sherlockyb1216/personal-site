# 个人主页 + 作品集 v1 实施计划

> **给执行者的说明：** 本计划由杨波亲手实现，lead 负责讲解、给关键代码、检查每一步结果。步骤用 `- [ ]` 勾选跟踪。v1 没有自动化测试框架——静态页面没有值得单测的逻辑，每步的验证 = 在浏览器里看到指定结果。v2（React 重写）不在本计划内。

**目标：** 手写一个能本地打开、手机上也正常的一页式个人主页（深色极简、三张空项目卡片），最后部署到 GitHub Pages 拿到公网地址。

**架构：** 三个静态文件——`index.html`（语义化结构）、`style.css`（CSS 变量 + Flex/Grid + 媒体查询）、`script.js`（菜单开合与年份）。不引入框架、构建工具、在线字体或第三方脚本；直接双击 `index.html` 就能看。

**技术栈：** HTML5 / CSS3（自定义属性、Grid、媒体查询）/ 原生 JS（ES2020）/ git + GitHub Pages。

**设计文档：** `docs/superpowers/specs/2026-11-27-personal-site-design.md`

## 全局约束

- 只用三个文件：`index.html`、`style.css`、`script.js`；无依赖、无构建步骤。
- 深色主题，强调色 `#2dd4bf`；系统字体栈，不加载在线字体。
- 中文文案；三张项目卡片为「待补充」占位；不出现手机号；邮箱与 GitHub 用 `you@example.com` / `github.com/yourname` 占位。
- 直接以 `file://` 打开必须可用（全部用相对路径）。
- 关掉 JS，页面内容仍完整可读、导航仍可用。
- 工作目录：`D:\MyProject\personal-site`。

## 结构约定（后续所有任务共用）

| 名称 | 作用 |
|---|---|
| `#top` / `#about` / `#projects` / `#skills` / `#contact` | 各区块的锚点 id |
| `.site-header` / `.header-inner` / `.logo` / `.site-nav` / `.nav-toggle` | 吸顶导航 |
| `.container` | 最大宽度 1080px、左右 24px 的居中容器 |
| `.hero` / `.eyebrow` / `.tagline` / `.hero-actions` | 首屏 |
| `.section` | 每个内容区块的上下留白 |
| `.projects-grid` / `.project-card` / `.project-card--empty` / `.card-title` / `.card-desc` / `.card-tags` | 项目区 |
| `.skills-grid` / `.skill-group` | 技能区 |
| `.contact-links` | 联系方式 |
| `.site-footer` / `#year` | 页脚与年份 |
| `.button` / `.button-ghost` | 按钮 |
| CSS 变量：`--bg` `--surface` `--text` `--muted` `--accent` `--border` `--radius` `--maxw` | 主题 |

## Review Focus（最可能出问题、但没人会主动测的五件事）

1. **375px 窄屏**：卡片应单列、导航折叠为按钮、页面不能出现横向滚动条。
2. **关掉 JS**：所有文字内容仍可见，导航锚点仍能跳转（菜单按钮失效可接受）。
3. **吸顶导航遮挡锚点**：点「关于」跳到对应标题时，标题不能被吸顶栏盖住 → 用 `scroll-padding-top` 解决，Task 2 检查。
4. **长文本溢出**：邮箱、GitHub 链接、长英文单词在卡片里不能撑破布局 → `overflow-wrap` 兜底，Task 3 检查。
5. **`file://` 直接打开**：不能有 404（样式/脚本路径错误）和控制台报错。

---

### Task 1：HTML 骨架

**Files：**
- Create: `D:\MyProject\personal-site\index.html`

**Interfaces：**
- Produces：上表全部 class / id；后续 CSS、JS 只按这些名字选择元素。

- [ ] **Step 1：新建 `index.html`**

完整内容如下（文案与结构是定稿，之后只改文字不改变结构）：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>杨波 · 大模型应用开发</title>
  <meta name="description" content="杨波的个人主页与作品集：大模型应用开发、RAG、AI 后端。" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="logo" href="#top">杨波</a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">菜单</button>
      <nav id="site-nav" class="site-nav" aria-label="主导航">
        <a href="#about">关于</a>
        <a href="#projects">项目</a>
        <a href="#skills">技能</a>
        <a href="#contact">联系</a>
      </nav>
    </div>
  </header>

  <main>
    <section id="top" class="hero container">
      <p class="eyebrow">大模型应用开发 / AIGC</p>
      <h1>你好，我是杨波</h1>
      <p class="tagline">把大模型能力做成可用的产品：微调、RAG、服务化。</p>
      <div class="hero-actions">
        <a class="button" href="#projects">看项目</a>
        <a class="button button-ghost" href="#contact">联系我</a>
      </div>
    </section>

    <section id="about" class="section container">
      <h2>关于我</h2>
      <p>（占位）这里写一段两三行的自我介绍：背景、正在做的事、关注的方向。</p>
    </section>

    <section id="projects" class="section container">
      <h2>精选项目</h2>
      <div class="projects-grid">
        <article class="project-card project-card--empty">
          <h3 class="card-title">项目一 · 待补充</h3>
          <p class="card-desc">项目简介占位：问题、做法、结果。</p>
          <p class="card-tags"><span>技术标签</span><span>技术标签</span></p>
        </article>
        <article class="project-card project-card--empty">
          <h3 class="card-title">项目二 · 待补充</h3>
          <p class="card-desc">项目简介占位：问题、做法、结果。</p>
          <p class="card-tags"><span>技术标签</span><span>技术标签</span></p>
        </article>
        <article class="project-card project-card--empty">
          <h3 class="card-title">项目三 · 待补充</h3>
          <p class="card-desc">项目简介占位：问题、做法、结果。</p>
          <p class="card-tags"><span>技术标签</span><span>技术标签</span></p>
        </article>
      </div>
    </section>

    <section id="skills" class="section container">
      <h2>技能</h2>
      <div class="skills-grid">
        <div class="skill-group">
          <h3>大模型与微调</h3>
          <ul><li>PyTorch / LoRA / PEFT</li><li>LLaMA-Factory / vLLM</li></ul>
        </div>
        <div class="skill-group">
          <h3>AI 应用</h3>
          <ul><li>LangChain</li><li>RAG / 向量检索</li></ul>
        </div>
        <div class="skill-group">
          <h3>后端</h3>
          <ul><li>FastAPI / Flask</li><li>异步 / 流式响应</li></ul>
        </div>
        <div class="skill-group">
          <h3>工具</h3>
          <ul><li>Docker / Linux</li><li>SQLite</li></ul>
        </div>
      </div>
    </section>

    <section id="contact" class="section container">
      <h2>联系</h2>
      <p>想聊聊项目或机会，欢迎来信。</p>
      <p class="contact-links">
        <a href="mailto:you@example.com">you@example.com</a>
        <a href="https://github.com/yourname">github.com/yourname</a>
      </p>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container"><p>© <span id="year">2026</span> 杨波</p></div>
  </footer>

  <script src="script.js"></script>
</body>
</html>
```

- [ ] **Step 2：双击打开，验证**

预期：白底黑字的朴素页面，所有文字从上到下可见；打开 F12 控制台**没有红色报错**（此时 `style.css` / `script.js` 还不存在，会有 404，属于正常，Task 2/5 会补上；若想避开，先建两个空文件）。

- [ ] **Step 3：讲清结构**

能回答：`<head>` 里放了什么、`<main>` 与 `<section>` 为什么这么用、`id` 和 `href="#..."` 如何对应、`aria-expanded` / `aria-controls` 是给谁看的。答不上就回看代码问 lead。

---

### Task 2：主题变量、排版、导航、首屏

**Files：**
- Create: `D:\MyProject\personal-site\style.css`

**Interfaces：**
- Consumes：Task 1 的 class 名。
- Produces：`--*` 变量供 Task 3/4 使用；`scroll-padding-top` 解决锚点遮挡。

- [ ] **Step 1：写 `:root` 与全局基础样式**

`--bg #0b0e13`、`--surface #141a22`、`--text #e7ecf3`、`--muted #9aa7b8`、`--accent #2dd4bf`、`--border #24303e`、`--radius 14px`、`--maxw 1080px`。
`*` 统一 `box-sizing: border-box`、清零 margin/padding；`html` 设 `scroll-behavior: smooth`、`scroll-padding-top: 80px`、`color-scheme: dark`；`body` 用系统字体栈（含 `Microsoft YaHei` / `PingFang SC`）、`line-height 1.7`、背景与文字色、`overflow-wrap: break-word`。

- [ ] **Step 2：写容器与吸顶导航**

`.container` 最大宽度 + 居中 + 24px 内边距；`.site-header` `position: sticky; top: 0; z-index: 10`、半透明背景 + `backdrop-filter: blur(8px)`、下边框；`.header-inner` Flex 两端对齐、高 64px；`.logo` 加粗、去下划线；`.site-nav` 横向排列、间距 24px；链接默认 `--muted`、悬停 `--accent`；`.nav-toggle` 桌面 `display: none`。

- [ ] **Step 3：写首屏与按钮**

`.hero` 最小高度约 76vh、Flex 纵向居中、上下留白；`h1` 用 `clamp(2.2rem, 5vw, 3.6rem)`；`.eyebrow` 强调色、字距放大、大写；`.tagline` `--muted`、最大宽度约 52ch；`.hero-actions` Flex 间距 12px；`.button` 强调色底、深色字、圆角胶囊；`.button-ghost` 透明底 + 边框。

- [ ] **Step 4：验证**

预期：深色页面；导航吸顶、滚动时仍在顶部；首屏文字与两个按钮正常。点击导航「关于」→ 跳到对应区块，**标题不被吸顶栏遮住**。

---

### Task 3：项目卡片、技能、联系、页脚

**Files：**
- Modify: `D:\MyProject\personal-site\style.css`（在 Task 2 之后追加）

- [ ] **Step 1：写 `.section` 与标题**

区块上下留白约 72px；`h2` 用 `clamp(1.5rem, 3vw, 2rem)`、下留白 24px，前面加一个 4px 强调色小方块（`::before`）。

- [ ] **Step 2：写项目区**

`.projects-grid` Grid 三列、间距 20px；`.project-card` 用 `--surface` 底、1px `--border` 边框、14px 圆角、24px 内边距；`.project-card--empty` 边框改虚线；悬停时上移 2px 且边框变强调色（`transition` 0.2s）；`.card-desc` `--muted`；`.card-tags` Flex 换行、等宽字体、小圆角标签，标签用 `--border` 描边。

- [ ] **Step 3：写技能区与联系区**

`.skills-grid` 两列、行距 16px 列距 40px；`.skill-group` 内 `ul` 去默认符号，`li` 前用强调色小短横；`.contact-links` Flex 间距 20px，链接强调色、悬停显示下划线；`.site-footer` 上边框 + 上下 24px、小字 `--muted`。

- [ ] **Step 4：验证**

预期：三张虚线卡片并排；技能四组两列；页脚年份显示 2026。把窗口拉窄，**不会出现横向滚动条**（此时未做媒体查询，卡片可能挤，属正常，Task 4 修）。检查长链接不撑破卡片。

---

### Task 4：响应式（≤768px）

**Files：**
- Modify: `D:\MyProject\personal-site\style.css`（末尾追加 `@media (max-width: 768px)`）

- [ ] **Step 1：窄屏导航**

`.nav-toggle` 改为显示；`.site-nav` 默认 `display: none`，改为绝对定位在吸顶栏下方、纵向排列、整宽、带下边框；`.site-nav.is-open` 显示（Task 5 的 JS 负责切这个类）。

- [ ] **Step 2：窄屏内容**

`.projects-grid`、`.skills-grid` 改单列；`.hero` 最小高度取消、上下留白减小。

- [ ] **Step 3：验证**

用 DevTools 设备模拟 375×667 与 320 宽：卡片单列、技能单列、菜单按钮出现、**无横向滚动**；回到桌面宽度，菜单按钮消失、导航恢复横排、三列卡片。

---

### Task 5：JS 交互

**Files：**
- Create: `D:\MyProject\personal-site\script.js`

**Interfaces：**
- Consumes：`.nav-toggle`、`#site-nav`、`#year`。
- 说明：平滑滚动改由 CSS 的 `scroll-behavior` 完成（比 JS 方案简单且无脚本也能用）；JS 只做菜单开合、关闭菜单、年份。

- [ ] **Step 1：写菜单开合**

监听 `.nav-toggle` 点击：切换 `#site-nav` 的 `is-open` 类；同步 `aria-expanded` 为 `"true"/"false"`；按钮文字在「菜单 / 关闭」间切换。

- [ ] **Step 2：点链接后收起菜单**

给 `#site-nav` 内每个链接加点击监听，移除 `is-open`、`aria-expanded` 置回 `"false"`、文字恢复「菜单」。可选：按 `Escape` 关闭。

- [ ] **Step 3：年份**

`document.getElementById('year').textContent = new Date().getFullYear()`（放在文件末尾即可，脚本在 `</body>` 前，DOM 已就绪）。

- [ ] **Step 4：验证**

375 宽：点「菜单」展开、再点收起、点「项目」后菜单自动收起并跳到项目区；桌面宽度：控制台无报错；DevTools 禁用 JS 后刷新：内容仍全部可见、导航锚点仍可跳（菜单按钮不工作属预期）。

---

### Task 6：上线到 GitHub Pages

**Files：**
- Create: `D:\MyProject\personal-site\README.md`（一句话简介 + 本地打开方式）

- [ ] **Step 1：本地 git**

```bash
cd D:\MyProject\personal-site
git init
git add .
git commit -m "feat: personal site v1"
```

预期：列出 `index.html` / `style.css` / `script.js` / `README.md` 等文件，提交成功。

- [ ] **Step 2：推到 GitHub**

在 GitHub 新建**公开**仓库 `personal-site`（不勾 README），按页面提示把本地仓库推上去：`git remote add origin ...`、`git branch -M main`、`git push -u origin main`。

- [ ] **Step 3：开启 Pages**

仓库 Settings → Pages → Source 选「Deploy from a branch」→ 分支 `main`、目录 `/ (root)` → Save。等 1–2 分钟。

- [ ] **Step 4：验证**

打开 `https://<你的用户名>.github.io/personal-site/`：页面完整、样式生效、控制台无报错；**用手机浏览器打开同一地址**。若资源 404，检查是否用了相对路径（本计划全部是相对路径，应正常）。

---

## 自检记录

- 设计文档 §7 的五个区块、§9 的五步走、§5 的约束都有对应任务；v2 明确不在本计划内。
- 三张空卡片、占位联系方式、无手机号——Task 1/3 落实。
- 无自动化测试：静态页面没有逻辑单测价值，验证方式为浏览器检查；JS 只有菜单与年份，Task 5 的检查覆盖。
