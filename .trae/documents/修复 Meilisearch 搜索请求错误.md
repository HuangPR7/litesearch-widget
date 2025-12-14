1. 分析错误根本原因：Meilisearch API 搜索端点使用 GET 方法，而当前代码使用 POST 方法
2. 修改 `src/widget.js` 中的 `fetchResults` 函数，将直接 Meilisearch API 调用从 POST 方法改为 GET 方法
3. 调整请求参数格式，使用查询参数而不是 JSON 数据
4. 测试修复后的代码，确保搜索功能正常工作
5. 检查是否还有其他相关问题需要修复

具体步骤：
1. 修改 `src/widget.js` 中的 `fetchResults` 函数，将直接 Meilisearch API 调用从 POST 方法改为 GET 方法
2. 使用 `URLSearchParams` 构建查询参数
3. 运行 `npm run build:widget` 重新构建 widget
4. 访问 http://localhost:5173/examples/vanilla-demo.html 测试搜索功能
5. 检查控制台是否还有错误

修复的文件路径：
- `src/widget.js`

修复的问题：
- 将直接 Meilisearch API 调用从 POST 方法改为 GET 方法
- 使用查询参数而不是 JSON 数据
- 确保请求格式符合 Meilisearch API 要求

验证步骤：
1. 启动 Meilisearch 服务器
2. 启动开发服务器
3. 访问 http://localhost:5173/examples/vanilla-demo.html
4. 在搜索框中输入关键词测试搜索功能
5. 检查控制台是否没有 400 Bad Request 错误
6. 确认搜索结果正确显示