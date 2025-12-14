1. 修复 search-service.ts 中重复的排序条件赋值问题
2. 检查其他可能的代码问题
3. 运行构建命令确保项目能正常构建
4. 启动开发服务器和 Meilisearch 服务器
5. 测试所有功能是否正常工作

具体步骤：
1. 修改 `src/shared/search-service.ts`，删除重复的 `searchParams.sort` 赋值
2. 运行 `npm run build:all` 确保项目能正常构建
3. 启动 Meilisearch 服务器
4. 运行 `npm run dev` 启动开发服务器
5. 访问 http://localhost:5173/examples/vanilla-demo.html 测试所有功能
6. 确保所有功能正常工作，没有任何错误

修复的文件路径：
- `src/shared/search-service.ts`

修复的问题：
- 移除重复的排序条件赋值
- 确保代码符合编码标准和最佳实践
- 确保所有功能模块正常工作