1. 修改打包配置，确保生成 dist/meili-search-widget.css 文件
2. 启动 Meilisearch 服务器
3. 导入真实数据到 Meilisearch
4. 修改示例文件使用真实数据
5. 启动开发服务器让用户测试

具体步骤：

1. 修改 vite.config.ts，添加 CSS 打包配置，确保生成 dist/meili-search-widget.css
2. 启动 Meilisearch 服务器（使用 docker 或本地二进制文件）
3. 运行 scripts/index-sample-data.js 导入真实数据
4. 修改 examples/vanilla-demo.html，设置 mockData 为 false，使用真实数据
5. 启动开发服务器，让用户可以通过 <http://localhost:5174/examples/vanilla-demo.html> 测试
6. 验证所有功能是否正常工作：

   * 渲染输入框与结果列表

   * 通过 data 属性配置

   * 去抖功能

   * 键盘导航

   * 高亮匹配字段

   * 支持两种网络模式

   * 自动 dispatch CustomEvent

