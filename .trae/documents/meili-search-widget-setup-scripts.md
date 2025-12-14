# Meili Search Widget 设置脚本文档

## 1. Meilisearch 快速启动脚本

### 1.1 setup-meili.sh (Linux/Mac)

```bash
#!/bin/bash
set -e

echo "🚀 开始设置 Meilisearch..."

# 检查Docker是否安装
if ! command -v docker &> /dev/null; then
    echo "❌ Docker 未安装，请先安装 Docker"
    echo "安装指南: https://docs.docker.com/get-docker/"
    exit 1
fi

# 设置环境变量
MEILI_PORT=${MEILI_PORT:-7700}
MEILI_MASTER_KEY=${MEILI_MASTER_KEY:-"$(openssl rand -hex 16)"}
MEILI_VERSION=${MEILI_VERSION:-"latest"}

echo "📋 配置信息:"
echo "  - 端口: $MEILI_PORT"
echo "  - Master Key: $MEILI_MASTER_KEY"
echo "  - 版本: $MEILI_VERSION"

# 启动Meilisearch容器
echo "🐳 启动 Meilisearch 容器..."
docker run -d \
  --name meilisearch-widget \
  -p $MEILI_PORT:7700 \
  -e MEILI_MASTER_KEY=$MEILI_MASTER_KEY \
  -v "$(pwd)/meili-data:/meili_data" \
  getmeili/meilisearch:$MEILI_VERSION

# 等待服务启动
echo "⏳ 等待 Meilisearch 启动..."
for i in {1..30}; do
    if curl -s -f "http://localhost:$MEILI_PORT/health" > /dev/null; then
        echo "✅ Meilisearch 已启动"
        break
    fi
    if [ $i -eq 30 ]; then
        echo "❌ Meilisearch 启动超时"
        exit 1
    fi
    sleep 1
done

# 创建示例索引
echo "📚 创建示例索引..."
curl -X POST "http://localhost:$MEILI_PORT/indexes" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $MEILI_MASTER_KEY" \
  -d '{
    "uid": "posts",
    "primaryKey": "id"
  }'

# 等待索引创建
sleep 2

# 配置索引设置
echo "⚙️ 配置索引设置..."
curl -X PATCH "http://localhost:$MEILI_PORT/indexes/posts/settings" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $MEILI_MASTER_KEY" \
  -d '{
    "searchableAttributes": ["title", "content", "tags"],
    "displayedAttributes": ["id", "title", "content", "url", "date", "tags"],
    "filterableAttributes": ["tags", "date"],
    "sortableAttributes": ["date"],
    "rankingRules": [
      "words",
      "typo", 
      "proximity",
      "attribute",
      "sort",
      "exactness",
      "date:desc"
    ]
  }'

# 输出环境变量
echo "📝 请保存以下环境变量:"
echo "export MEILI_HOST=http://localhost:$MEILI_PORT"
echo "export MEILI_MASTER_KEY=$MEILI_MASTER_KEY"
echo "export MEILI_API_KEY=$MEILI_MASTER_KEY"

# 创建.env文件
cat > .env << EOF
MEILI_HOST=http://localhost:$MEILI_PORT
MEILI_MASTER_KEY=$MEILI_MASTER_KEY
MEILI_API_KEY=$MEILI_MASTER_KEY
EOF

echo "✅ 设置完成！Meilisearch 正在运行"
echo "🌐 管理界面: http://localhost:$MEILI_PORT"
echo "📖 API文档: http://localhost:$MEILI_PORT/docs"
```

### 1.2 Windows 设置说明

对于Windows用户，提供以下替代方案：

#### 方案1：使用Docker Desktop
```powershell
# 在PowerShell中运行
docker run -d `
  --name meilisearch-widget `
  -p 7700:7700 `
  -e MEILI_MASTER_KEY=your_master_key `
  -v "${PWD}/meili-data:/meili_data" `
  getmeili/meilisearch:latest
```

#### 方案2：使用二进制文件
```powershell
# 下载Meilisearch
Invoke-WebRequest -Uri "https://github.com/meilisearch/meilisearch/releases/download/v1.0.0/meilisearch-windows-amd64.exe" -OutFile "meilisearch.exe"

# 启动服务
$env:MEILI_MASTER_KEY = "your_master_key"
.\meilisearch.exe --master-key $env:MEILI_MASTER_KEY
```

## 2. 数据索引脚本

### 2.1 index-sample-data.js

```javascript
#!/usr/bin/env node
/**
 * Meilisearch 数据索引脚本
 * 功能：创建索引并导入示例数据
 */

const { MeiliSearch } = require('meilisearch');
const fs = require('fs').promises;
const path = require('path');

// 配置
const config = {
  host: process.env.MEILI_HOST || 'http://localhost:7700',
  apiKey: process.env.MEILI_API_KEY || process.env.MEILI_MASTER_KEY,
  indexName: 'posts',
  dataFile: path.join(__dirname, '../examples/sample-data.json'),
  maxRetries: 3,
  retryDelay: 1000
};

// 日志函数
const logger = {
  info: (msg) => console.log(`[INFO] ${new Date().toISOString()} ${msg}`),
  error: (msg) => console.error(`[ERROR] ${new Date().toISOString()} ${msg}`),
  success: (msg) => console.log(`[SUCCESS] ${new Date().toISOString()} ${msg}`)
};

// 重试包装函数
async function withRetry(fn, retries = config.maxRetries) {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === retries - 1) throw error;
      logger.info(`重试 ${i + 1}/${retries - 1}...`);
      await new Promise(resolve => setTimeout(resolve, config.retryDelay));
    }
  }
}

// 创建Meilisearch客户端
function createClient() {
  return new MeiliSearch({
    host: config.host,
    apiKey: config.apiKey
  });
}

// 读取示例数据
async function loadSampleData() {
  try {
    const data = await fs.readFile(config.dataFile, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    logger.error(`读取数据文件失败: ${error.message}`);
    throw error;
  }
}

// 创建索引
async function createIndex(client) {
  try {
    logger.info(`创建索引: ${config.indexName}`);
    const task = await client.createIndex(config.indexName, {
      primaryKey: 'id'
    });
    
    // 等待任务完成
    await client.waitForTask(task.taskUid);
    logger.success(`索引创建成功: ${config.indexName}`);
    
  } catch (error) {
    if (error.code === 'index_already_exists') {
      logger.info(`索引已存在: ${config.indexName}`);
    } else {
      throw error;
    }
  }
}

// 配置索引设置
async function configureIndex(client) {
  logger.info('配置索引设置...');
  
  const settings = {
    searchableAttributes: ['title', 'content', 'tags'],
    displayedAttributes: ['id', 'title', 'content', 'url', 'date', 'tags', 'author'],
    filterableAttributes: ['tags', 'date', 'author'],
    sortableAttributes: ['date', 'title'],
    rankingRules: [
      'words',
      'typo',
      'proximity', 
      'attribute',
      'sort',
      'exactness',
      'date:desc'
    ],
    typoTolerance: {
      enabled: true,
      minWordSizeForTypos: {
        oneTypo: 5,
        twoTypos: 9
      }
    },
    pagination: {
      maxTotalHits: 1000
    }
  };
  
  const task = await client.index(config.indexName).updateSettings(settings);
  await client.waitForTask(task.taskUid);
  
  logger.success('索引配置完成');
}

// 索引数据
async function indexData(client, documents) {
  logger.info(`开始索引 ${documents.length} 条文档...`);
  
  // 分批处理，每批100条
  const batchSize = 100;
  const batches = [];
  
  for (let i = 0; i < documents.length; i += batchSize) {
    batches.push(documents.slice(i, i + batchSize));
  }
  
  let totalIndexed = 0;
  
  for (let i = 0; i < batches.length; i++) {
    const batch = batches[i];
    logger.info(`索引批次 ${i + 1}/${batches.length} (${batch.length} 条文档)`);
    
    const task = await client.index(config.indexName).addDocuments(batch);
    await client.waitForTask(task.taskUid);
    
    totalIndexed += batch.length;
    logger.success(`批次 ${i + 1} 完成，已索引 ${totalIndexed}/${documents.length} 条文档`);
  }
  
  return totalIndexed;
}

// 验证索引
async function validateIndex(client) {
  logger.info('验证索引...');
  
  // 检查文档数量
  const stats = await client.index(config.indexName).getStats();
  logger.info(`索引统计: ${JSON.stringify(stats, null, 2)}`);
  
  // 执行测试搜索
  const searchResults = await client.index(config.indexName).search('测试', {
    limit: 3
  });
  
  logger.info(`测试搜索结果: 找到 ${searchResults.estimatedTotalHits} 条结果`);
  
  if (searchResults.hits.length > 0) {
    logger.success('搜索功能验证通过');
  } else {
    logger.error('搜索功能验证失败：没有找到结果');
  }
  
  return stats;
}

// 主函数
async function main() {
  logger.info('=== Meilisearch 数据索引开始 ===');
  logger.info(`目标服务器: ${config.host}`);
  
  try {
    // 创建客户端
    const client = createClient();
    
    // 检查连接
    await withRetry(async () => {
      const health = await client.health();
      logger.success('Meilisearch 连接正常');
    });
    
    // 加载数据
    const documents = await loadSampleData();
    logger.info(`加载了 ${documents.length} 条示例数据`);
    
    // 创建和配置索引
    await withRetry(() => createIndex(client));
    await withRetry(() => configureIndex(client));
    
    // 索引数据
    const totalIndexed = await withRetry(() => indexData(client, documents));
    
    // 验证结果
    const stats = await withRetry(() => validateIndex(client));
    
    // 生成报告
    logger.success('=== 索引完成报告 ===');
    logger.success(`索引名称: ${config.indexName}`);
    logger.success(`索引文档数: ${stats.numberOfDocuments}`);
    logger.success(`数据库大小: ${stats.databaseSize} 字节`);
    logger.success(`最后更新: ${stats.lastUpdate}`);
    
    // 输出环境变量配置
    console.log('\n📋 环境变量配置:');
    console.log(`export MEILI_HOST="${config.host}"`);
    console.log(`export MEILI_API_KEY="${config.apiKey}"`);
    console.log(`export MEILI_INDEX_NAME="${config.indexName}"`);
    
  } catch (error) {
    logger.error(`索引过程失败: ${error.message}`);
    if (error.stack) {
      console.error(error.stack);
    }
    process.exit(1);
  }
}

// 如果直接运行此脚本
if (require.main === module) {
  main().catch(error => {
    logger.error(`未捕获的错误: ${error.message}`);
    process.exit(1);
  });
}

module.exports = { main, config };
```

### 2.2 示例数据文件 (examples/sample-data.json)

```json
[
  {
    "id": 1,
    "title": "如何使用Meilisearch构建搜索功能",
    "content": "Meilisearch是一个开源的搜索引擎，提供了快速、相关的搜索体验。它支持即时搜索、容错处理和自定义排名规则。本文将介绍如何在前端项目中集成Meilisearch，包括安装配置、索引创建和搜索界面开发。",
    "url": "/blog/meilisearch-tutorial",
    "date": "2024-01-15T00:00:00Z",
    "tags": ["教程", "搜索引擎", "JavaScript"],
    "author": "张三"
  },
  {
    "id": 2,
    "title": "React Hooks最佳实践指南",
    "content": "React Hooks改变了我们编写React组件的方式。本文深入探讨useState、useEffect、useContext等常用Hooks的最佳实践，包括性能优化、自定义Hooks设计和常见陷阱避免。",
    "url": "/blog/react-hooks-guide",
    "date": "2024-01-20T00:00:00Z",
    "tags": ["React", "JavaScript", "前端开发"],
    "author": "李四"
  },
  {
    "id": 3,
    "title": "现代CSS布局技术对比",
    "content": "Flexbox、Grid和传统布局方式的详细对比。Flexbox适合一维布局，Grid适合二维布局。本文通过实例演示各种布局技术的适用场景和最佳实践。",
    "url": "/blog/css-layout-comparison",
    "date": "2024-01-25T00:00:00Z",
    "tags": ["CSS", "布局", "前端开发"],
    "author": "王五"
  },
  {
    "id": 4,
    "title": "JavaScript异步编程完全指南",
    "content": "从回调函数到Promise，再到async/await，JavaScript异步编程的演进历程。深入理解事件循环、微任务和宏任务的概念，掌握异步错误处理技巧。",
    "url": "/blog/javascript-async-guide",
    "date": "2024-02-01T00:00:00Z",
    "tags": ["JavaScript", "异步编程", "Promise"],
    "author": "赵六"
  },
  {
    "id": 5,
    "title": "Vue 3 Composition API实战教程",
    "content": "Vue 3引入的Composition API提供了更灵活的代码组织方式。本文通过实际项目案例，展示如何使用Composition API构建可复用的逻辑，以及它与Options API的区别。",
    "url": "/blog/vue3-composition-api",
    "date": "2024-02-05T00:00:00Z",
    "tags": ["Vue.js", "JavaScript", "前端框架"],
    "author": "孙七"
  },
  {
    "id": 6,
    "title": "Web性能优化实战技巧",
    "content": "网站性能直接影响用户体验和SEO排名。本文涵盖图片优化、代码分割、懒加载、缓存策略等实用技巧，帮助开发者构建高性能的Web应用。",
    "url": "/blog/web-performance-tips",
    "date": "2024-02-10T00:00:00Z",
    "tags": ["性能优化", "Web开发", "最佳实践"],
    "author": "周八"
  },
  {
    "id": 7,
    "title": "TypeScript进阶类型系统",
    "content": "深入TypeScript的高级类型特性，包括条件类型、映射类型、模板字面量类型等。通过实例演示如何利用类型系统构建更安全、更可维护的应用。",
    "url": "/blog/typescript-advanced-types",
    "date": "2024-02-15T00:00:00Z",
    "tags": ["TypeScript", "类型系统", "JavaScript"],
    "author": "吴九"
  },
  {
    "id": 8,
    "title": "前端测试策略与实践",
    "content": "单元测试、集成测试和端到端测试的完整测试策略。比较Jest、Vitest、Cypress等测试工具，建立可靠的前端测试体系。",
    "url": "/blog/frontend-testing-strategy",
    "date": "2024-02-20T00:00:00Z",
    "tags": ["测试", "Jest", "Cypress", "前端开发"],
    "author": "郑十"
  },
  {
    "id": 9,
    "title": "微前端架构设计与实现",
    "content": "微前端架构允许团队独立开发和部署应用的不同部分。探讨single-spa、Module Federation等实现方案，以及在实际项目中的应用经验。",
    "url": "/blog/micro-frontend-architecture",
    "date": "2024-02-25T00:00:00Z",
    "tags": ["微前端", "架构设计", "前端工程化"],
    "author": "钱十一"
  },
  {
    "id": 10,
    "title": "现代前端工具链详解",
    "content": "从代码编辑到生产部署的完整前端工具链。涵盖包管理器、构建工具、代码检查、格式化、测试和部署等各个环节的最佳实践。",
    "url": "/blog/modern-frontend-toolchain",
    "date": "2024-03-01T00:00:00Z",
    "tags": ["工具链", "构建工具", "前端工程化"],
    "author": "陈十二"
  }
]
```

## 3. 使用说明

### 3.1 快速开始

```bash
# 1. 克隆项目
git clone https://github.com/your-username/meili-search-widget.git
cd meili-search-widget

# 2. 安装依赖
npm install

# 3. 启动Meilisearch
./scripts/setup-meili.sh

# 4. 索引示例数据
node scripts/index-sample-data.js

# 5. 启动开发服务器
npm run dev
```

### 3.2 环境变量配置

创建 `.env` 文件：
```bash
# Meilisearch配置
MEILI_HOST=http://localhost:7700
MEILI_MASTER_KEY=your_master_key_here
MEILI_API_KEY=your_api_key_here

# 应用配置
PORT=3000
NODE_ENV=development
```

### 3.3 使用Meili Cloud

要使用Meili Cloud服务：

1. 注册Meili Cloud账户：https://www.meilisearch.com/cloud
2. 创建新项目并获取API密钥
3. 更新环境变量：
```bash
MEILI_HOST=https://your-project.meilisearch.com
MEILI_API_KEY=your_cloud_api_key
```

### 3.4 自定义数据索引

创建自定义数据文件 `custom-data.json`：
```json
[
  {
    "id": "unique-id",
    "title": "文档标题",
    "content": "文档内容",
    "url": "/path/to/document",
    "date": "2024-01-01T00:00:00Z",
    "tags": ["标签1", "标签2"]
  }
]
```

运行自定义索引：
```bash
DATA_FILE=./custom-data.json INDEX_NAME=custom-index node scripts/index-sample-data.js
```

## 4. 故障排除

### 常见问题

1. **连接失败**
   - 检查Meilisearch服务是否运行
   - 验证主机地址和端口
   - 确认API密钥正确

2. **索引创建失败**
   - 检查索引名称是否已存在
   - 验证数据格式正确
   - 查看Meilisearch日志

3. **搜索无结果**
   - 确认数据已成功索引
   - 检查搜索字段配置
   - 验证查询语法正确

### 调试模式

启用详细日志：
```bash
DEBUG=meili:* node scripts/index-sample-data.js
```

### 性能优化

- 大批量数据索引时使用分批处理
- 合理配置索引设置和排名规则
- 监控API响应时间和错误率