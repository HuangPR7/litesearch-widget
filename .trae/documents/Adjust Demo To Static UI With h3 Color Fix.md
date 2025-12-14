## 变更范围
- 移除本地模拟搜索（mock fetch、mock-data.json、提示词交互、动画等），仅保留可复制的静态搜索框 UI。
- 维持 Apple 风格与多语言切换（中/英/日/韩/法/德）。
- 修正并统一 `h3` 标题颜色，确保对比度≥4.5:1。

## 页面与资源调整
### 需要更新的文件
- `demo/index.html`: 
  - 保留导航、Hero、Customers、How to Use 三步集成。
  - 搜索区域仅展示静态搜索框 UI（不触发实时搜索）。
  - 保留语言切换 UI，但仅切换文案，不触发搜索逻辑。
- `demo/styles.css`: 
  - 统一 `h3` 颜色方案（见下文），并兼容深色背景区块（如 `.code-section`）。
  - 移除或弱化与搜索交互相关的动效样式。
- `demo/demo.js`: 
  - 移除 `interceptFetchRequests`、提示词点击事件、重初始化逻辑。
  - 保留 i18n 文案对象与语言切换（仅更新文本，不驱动搜索）。
- 删除或不引用：`demo/mock-data.json`、与搜索结果相关的 DOM 片段和脚本。

## h3 颜色双方案（可切换）
- 方案 A（推荐，Apple 风格）：
  - 默认浅色背景下：`h3 { color: #1d1d1f; }`（对比度≈19.3:1）
  - 深色背景区块：`.code-section h3 { color: #ffffff; }`（对比度≈15.6:1）
  - 深色模式：`@media (prefers-color-scheme: dark) { h3 { color: #f5f5f7; } }`
- 方案 B（更强对比）：
  - 默认浅色背景下：`h3 { color: #111111; }`（对比度≈21:1）
  - 深色背景区块：`.code-section h3 { color: #ffffff; }`
  - 深色模式同方案 A。
- 实现方式（CSS 变量便于切换）：
```css
:root { --heading-color: #1d1d1f; }
h3 { color: var(--heading-color); }
.code-section h3 { color: #ffffff; }
@media (prefers-color-scheme: dark) { h3 { color: #f5f5f7; } }
/* 切换方案 B：仅改变量 */
/* :root { --heading-color: #111111; } */
```

## UI 与文案
- 保持 Apple 设计语言：San Francisco 字体、毛玻璃导航、卡片阴影、大圆角、轻动效（非交互搜索）。
- Customers 四类与三大优势文案保留；How to Use 区块保留三步集成代码片段。

## 环境隔离与部署
- Demo 完全前端静态，无网络依赖；生产仍通过 `dist` 部署或真实后端。
- GitHub Pages：
  - `gh-pages` 分支仅包含 `demo/` 所需静态文件（`index.html`, `styles.css`, `demo.js`, `lib/*`）。
  - 页面路径：`https://<username>.github.io/<repo>/` 或 `.../demo/`。
  - 快速迭代：保留清晰目录结构与最小依赖。

## 验收与测试
- 对比度测试：
  - 使用 Chrome DevTools + Lighthouse / axe 手动检测 `h3` 对比度≥4.5:1。
- 跨浏览器设备：
  - Chrome/Firefox/Safari/Edge，Windows/macOS/iOS/Android。
- 视觉协调性：
  - 检查浅色/深色背景下标题可读性；深色模式切换验证。

## 回滚与变更记录
- 删除的交互脚本和 mock 数据以注释方式标注替代路径，保留变更说明（提交信息）。

## 交付
- 更新后的静态 Demo 源码包（仅静态资源与页面）。
- GitHub Pages 可访问链接与部署说明。
- QA Checklist（对比度、跨浏览器、深色模式）。

如您确认此方案，我将开始执行文件更新与清理，并提供最终可访问的 GitHub Pages 链接与测试报告。