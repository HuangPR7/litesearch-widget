## 目标

* 将当前本地可访问的 `http://localhost:8000/demo/` 静态页面，部署到 GitHub Pages，使其通过 `https://<用户名>.github.io/<仓库名>/demo/` 或 `https://<用户名>.github.io/demo/` 对外访问。

## 现状与定位

* Demo 路由来源：`server/index.js` 使用 Express 静态服务映射项目根的 `demo/` 目录到 `/demo` 路由。

* Demo 入口文件：`demo/index.html`，并引用 `demo/styles.css`、`demo/demo.js`、`demo/lib/meili-search-widget.css` 等静态资源。

* 静态构建产物：库构建输出位于 `meili-search-widget/dist/`；Demo 引用资源已存在于 `demo/lib/`，Demo 本身非 Vite SPA，无需配置 `base`。

* 目前仓库无 GitHub Pages 工作流，需新增部署流程。

## 实施方案

1. 分支策略与 Pages 模式

* 方案 A（推荐）：使用 GitHub Actions 自动化，将 `demo/` 目录发布到 GitHub Pages（Pages from GitHub Actions）。

* 方案 B：使用 `gh-pages` 分支或 `docs/` 目录作为 Pages 源（手动或脚本推送）。

1. 构建/打包准备

* 因 Demo 为纯静态 HTML+JS+CSS，且引用的库资源已在 `demo/lib/`，无需额外构建。只需确保 `demo/` 目录完整包含访问所需的所有文件。

* 如需同步最新库样式或脚本：先在 `meili-search-widget/` 运行 `npm run build`，将产物复制到 `demo/lib/`（目前看来 `demo/lib` 已存在文件可用）。

1. GitHub Actions 工作流（方案 A）

* 在仓库添加工作流文件 `.github/workflows/deploy-pages.yml`：

  * 触发：`push` 到 `main` 或手动 `workflow_dispatch`

  * 步骤：

    * `actions/checkout@v4`

    * 可选：在 `meili-search-widget` 下运行 `npm ci && npm run build`，如需刷新库产物

    * 将 `demo/` 目录作为发布内容

    * 使用 `actions/upload-pages-artifact` 与 `actions/deploy-pages` 完成部署

* Pages 设置为 GitHub Actions 部署（Repository Settings → Pages → Source: GitHub Actions）。

1. `gh-pages` 分支方式（方案 B）

* 使用脚本将 `demo/` 目录内容推送到 `gh-pages` 分支根路径：

  * `git subtree push` 或使用 `gh-pages` npm 包

  * 仓库设置 Pages Source 为 `gh-pages` 分支根目录

* 访问路径示例：`https://<用户名>.github.io/<仓库名>/demo/`

1. 资源路径与访问校验

* 因 Demo 使用相对路径（如 `./styles.css`），部署到子路径 `<repo>/demo/` 时可直接访问，无需改写 `base`。

* 完成部署后，打开 Pages URL，验证样式/脚本加载是否正常，确保 `demo/lib` 下资源均正确引用。

1. 输出与验收

* 给出最终线上地址：如 `https://<用户名>.github.io/<仓库名>/demo/`

* 验证交互：输入框、下拉、动画与建议点击是否正常；控制台无 404 或跨域错误。

## 需要您确认的信息

* GitHub 仓库：所有者与仓库名（例如 ）PerryHuang

* Pages 部署目标：用户主页（`<用户名>.github.io`）还是项目页（`<用户名>.github.io/<仓库名>`）

* 分支：默认 `main`？是否允许我们新增工作流文件（GitHub Actions）或创建 `gh-pages` 分支

## 我们的后续操作（在您确认后执行）

* 新增并提交 GitHub Actions 部署工作流（或配置 `gh-pages` 分支），将 `demo/` 目录发布到 Pages。

* 如需更新库产物：执行库构建并同步到 `demo/lib/`。

* 推送到远程仓库，触发部署，并提供最终可访问链接。

