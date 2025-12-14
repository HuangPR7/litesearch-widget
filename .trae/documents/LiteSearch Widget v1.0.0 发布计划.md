# LiteSearch Widget v1.0.0 发布计划

## 任务概述
将项目从 "Meilisearch Embeddable Widget" 重命名为 "LiteSearch Widget"，并发布首个稳定版本 v1.0.0。

## 执行步骤

### 1. 创建/更新 dist/widget.js 和 dist/widget.min.js
- 检查 dist/widget.js 是否存在，如不存在则从 src/widget.js 创建
- 在两个文件顶部添加标准注释
- 确保 dist/widget.min.js 已压缩

### 2. 更新 package.json
- 修改 "name" 为 "litesearch-widget"
- 修改 "version" 为 "1.0.0"
- 更新 "description" 字段
- 更新 "keywords" 字段
- 添加 "repository" 字段

### 3. 更新 README.md
- 添加产品标题 "LiteSearch Widget v1.0.0"
- 添加插件简介
- 添加 script 引用示例

### 4. 创建 CHANGELOG.md
- 写入 "v1.0.0 – First stable release"

## 预期结果
- 所有文件都已正确更新
- 项目已重命名为 LiteSearch Widget
- 首个稳定版本 v1.0.0 已准备就绪
- 客户可下载的最终版本文件已生成

## 执行顺序
1. 创建 dist/widget.js（如果不存在）
2. 更新 dist/widget.js 和 dist/widget.min.js 的头部注释
3. 更新 package.json
4. 更新 README.md
5. 创建 CHANGELOG.md
6. 验证所有更改

我将一次性完成所有这些更改，确保项目顺利发布。