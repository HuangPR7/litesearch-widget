1. 调整 Vite 配置，确保 `src/widget.js` 被正确打包为 UMD 格式，并生成对应的 CSS 文件
2. 创建新的 `examples/vanilla-demo.html` 文件，展示如何使用打包后的 UMD 文件
3. 确保项目能够正常构建，并启动服务器进行测试
4. 检查并完善现有的 React 组件实现
5. 生成必要的文档和示例文件

具体步骤：
1. 修改 `vite.config.ts`，确保 widget 模式能够正确打包 `src/widget.js` 为 UMD 格式，并输出到 `dist/meili-search-widget.min.js`
2. 创建 `examples/vanilla-demo.html`，包含多种配置示例（默认、中文、带分页）
3. 运行 `npm run build:widget` 生成打包文件
4. 启动开发服务器，测试示例文件
5. 检查并完善 React 组件实现
6. 确保所有功能都能正常工作：
   - 渲染输入框与结果列表
   - 通过 data 属性配置
   - 去抖功能
   - 键盘导航
   - 高亮匹配字段
   - 支持两种网络模式
   - 自动 dispatch CustomEvent