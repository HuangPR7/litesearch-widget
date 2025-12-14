**目标**

* 建立 `button`/`div.language-buttons` 与 `select#language-selector` 的双向数据绑定与实时同步；涵盖样式、功能逻辑与状态（active/disabled）。

* 添加变更监听与异常保护，确保跨浏览器稳定。

**架构设计**

* **单一数据源**：在 `demo/demo.js` 内新增 `languageStore`（`current`, `enabled`, `observers`）。

  * `setLanguage(lang)`: 更新 `store.current`，同步 UI（按钮高亮、`select.value`、占位符文本）。

  * `setEnabled(lang, bool)`: 控制禁用状态（按钮/`select option`）。

  * `subscribe(fn)`: 供 UI层注册回调，统一触发更新。

* **元素引用**：缓存 `buttonsNodeList`（`.language-button`）、`buttonsContainer`（`.language-buttons`）、`selectEl`（`#language-selector`）。

**事件与监听**

* **按钮点击**：监听 `click`，调用 `setLanguage(data-lang)`；更新 `active` 类与 `aria-pressed`。

* **选择框变更**：监听 `change`，调用 `setLanguage(select.value)`；同步按钮高亮。

* **状态变更**：

  * 使用 `MutationObserver` 监听：

    * `buttonsContainer` 与各按钮的 `attributes`（`class`, `style`, `disabled`）。

    * 当检测到 `active`/`disabled`/`style` 改动时：

      * 若 `active` 改动：调用 `setLanguage(lang)`；

      * 若 `disabled` 改动：调用 `setEnabled(lang, !disabled)`；同步 `option.disabled`；

      * 若 `style` 改动（颜色/尺寸/形状）：

        * 计算当前选中按钮的关键样式（`color`, `backgroundColor`, `borderRadius`, `fontSize`）。

        * 实时镜像到 `select`（或其容器）以保持外观协调（通过内联样式或 CSS 变量）。

* **实时性**：回调中使用 `queueMicrotask` 或 `requestAnimationFrame` 执行 UI 更新，避免延迟与布局抖动。

**样式同步策略**

* 引入轻量样式镜像函数 `applyStylesToSelect(btn)`：

  * 读取 `getComputedStyle(btn)` 的关键属性，设置到 `selectEl.style`（或在根上设置 `--accent-color`、`--radius` 等变量）。

* 在暗色模式下（`prefers-color-scheme: dark`），优先使用 CSS 变量方案以减少内联覆盖。

**异常处理**

* `safeRun(fn)` 包装所有监听与更新：`try/catch` 记录错误，不阻断主流程。

* DOM 要素缺失时进行降级：

  * 若按钮或 `select` 未找到，跳过绑定并输出 warn；保留现有语言文案渲染。

* 观察者资源释放：在 `visibilitychange` 或 `pagehide` 时断开 `MutationObserver`。

**兼容性测试**

* 浏览器：Chrome/Edge/Firefox/Safari。

* 用例：

  * 点击按钮切换语言 → `select` 同步改变；

  * 直接更改 `select` → 按钮高亮同步；

  * 按钮被 `disabled` → `select option` 实时变为不可选；

  * 修改按钮样式（颜色/圆角/字号） → `select` 外观即时镜像；

  * 深色模式下样式一致；

  * 异常模拟（移除某个按钮/option）不导致崩溃。

**实施文件**

* `demo/demo.js`：新增 `languageStore`、事件绑定与 `MutationObserver`、`applyStylesToSelect`、异常保护。

* `demo/styles.css`：添加统一的 CSS 变量（如 `--accent-color`, `--radius`）和 `select` 基础样式，便于样式镜像。

* `demo/index.html`：无需结构变更（现有 `.language-buttons` 与 `#language-selector` 即可）。

**验收标准**

* 任一 `button`/`div` 的样式或状态变更均能在 1 帧内（≤16ms）同步到 `select`。

* 不同交互路径（按钮/下拉/禁用状态）互不冲突且双向同步。

* 无未捕获异常；Lighthouse/axe 对比度与可访问性通过。

