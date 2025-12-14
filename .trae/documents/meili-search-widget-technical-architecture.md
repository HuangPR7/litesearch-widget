## 1. 架构设计

```mermaid
graph TD
    A[用户浏览器] --> B[Vanilla JS Widget]
    A --> C[React组件]
    B --> D[后端代理API]
    C --> D
    D --> E[Meilisearch服务]
    
    subgraph "前端层"
        B
        C
    end
    
    subgraph "服务层"
        D
    end
    
    subgraph "数据层"
        E
    end
```

## 2. 技术描述

- **前端**: Vanilla JS (ES6+) + React 18
- **构建工具**: Vite (Rollup)
- **后端**: Node.js + Express (可选代理)
- **搜索引擎**: Meilisearch
- **测试**: Vitest + Playwright
- **CI/CD**: GitHub Actions
- **包管理**: npm

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 主页，展示搜索组件demo |
| /api/search | 搜索API端点，接收搜索请求 |
| /examples/vanilla-demo.html | Vanilla JS使用示例 |
| /examples/react-demo.html | React组件使用示例 |

## 4. API定义

### 4.1 搜索API

**POST /api/search**

请求参数：
| 参数名 | 参数类型 | 是否必需 | 描述 |
|--------|----------|----------|------|
| q | string | true | 搜索关键词 |
| filters | string | false | 过滤条件 |
| page | number | false | 页码，默认1 |
| per_page | number | false | 每页数量，默认10 |

响应格式：
```json
{
  "hits": [
    {
      "id": 1,
      "title": "文章标题",
      "content": "文章内容摘要...",
      "url": "/posts/1",
      "_formatted": {
        "title": "<em>文章</em>标题",
        "content": "<em>文章</em>内容..."
      }
    }
  ],
  "totalHits": 25,
  "processingTimeMs": 12,
  "page": 1,
  "per_page": 10
}
```

### 4.2 数据类型定义

```typescript
interface SearchResult {
  hits: SearchHit[];
  totalHits: number;
  processingTimeMs: number;
  page: number;
  per_page: number;
}

interface SearchHit {
  id: string | number;
  title: string;
  content: string;
  url: string;
  _formatted?: {
    title: string;
    content: string;
  };
}

interface WidgetConfig {
  host: string;
  apiKey?: string;
  placeholder?: string;
  perPage?: number;
  debounce?: number;
  fuzzy?: boolean;
  filters?: string;
  theme?: 'light' | 'dark' | 'auto';
}
```

## 5. 服务器架构

```mermaid
graph TD
    A[客户端请求] --> B[Express中间件]
    B --> C[限流检查]
    C --> D[CORS验证]
    D --> E[认证检查]
    E --> F[搜索控制器]
    F --> G[Meilisearch客户端]
    G --> H[结果处理]
    H --> I[响应返回]
    
    subgraph "Express服务器"
        B
        C
        D
        E
        F
        H
    end
    
    subgraph "外部服务"
        G
    end
```

## 6. 数据模型

### 6.1 索引结构

Meilisearch索引配置：
- 索引名称: posts
- 可搜索属性: title, content, tags
- 显示属性: id, title, content, url, date, tags
- 可过滤属性: tags, date
- 排序属性: date:desc

### 6.2 示例数据结构

```json
{
  "id": 1,
  "title": "如何使用Meilisearch构建搜索功能",
  "content": "Meilisearch是一个开源的搜索引擎，提供了快速、相关的搜索体验...",
  "url": "/blog/meilisearch-tutorial",
  "date": "2024-01-15T00:00:00Z",
  "tags": ["教程", "搜索引擎", "JavaScript"]
}
```

### 6.3 数据库配置

Meilisearch设置：
```bash
# 创建索引
curl -X POST 'http://localhost:7700/indexes' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer YOUR_MASTER_KEY' \
  -d '{
    "uid": "posts",
    "primaryKey": "id"
  }'

# 设置可搜索属性
curl -X PATCH 'http://localhost:7700/indexes/posts/settings' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer YOUR_MASTER_KEY' \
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
      "exactness"
    ]
  }'
```

## 7. 构建配置

### 7.1 Vite配置

```javascript
// vite.config.js
import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/widget.js'),
      name: 'MeiliSearchWidget',
      fileName: (format) => `meili-search-widget.${format}.js`,
      formats: ['es', 'umd', 'cjs']
    },
    rollupOptions: {
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM'
        }
      }
    },
    minify: 'terser',
    sourcemap: true
  }
});
```

### 7.2 包配置

```json
{
  "name": "meili-search-widget",
  "version": "1.0.0",
  "main": "dist/meili-search-widget.cjs.js",
  "module": "dist/meili-search-widget.es.js",
  "unpkg": "dist/meili-search-widget.umd.js",
  "types": "dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/meili-search-widget.es.js",
      "require": "./dist/meili-search-widget.cjs.js"
    },
    "./react": {
      "import": "./dist/react.es.js",
      "require": "./dist/react.cjs.js"
    }
  }
}
```

## 8. 部署架构

### 8.1 本地开发
```bash
# 启动Meilisearch
docker run -it --rm -p 7700:7700 getmeili/meilisearch:latest

# 启动开发服务器
npm run dev

# 构建项目
npm run build
```

### 8.2 生产部署

1. **CDN部署**: 将dist/目录文件上传至CDN
2. **npm发布**: 发布到npm registry
3. **Docker部署**: 使用Docker Compose部署完整服务

### 8.3 环境变量

```bash
# Meilisearch配置
MEILI_HOST=http://localhost:7700
MEILI_MASTER_KEY=your_master_key
MEILI_API_KEY=your_search_key

# 后端API配置
PORT=3000
ALLOWED_ORIGINS=http://localhost:3000,https://yourdomain.com
ENABLE_BASIC_AUTH=false
BASIC_AUTH_USERNAME=admin
BASIC_AUTH_PASSWORD=password

# 速率限制
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX_REQUESTS=60
```

## 9. 监控与日志

### 9.1 性能监控
- 搜索响应时间统计
- API请求成功率监控
- 前端加载时间追踪

### 9.2 错误处理
```javascript
// 统一的错误响应格式
{
  "error": {
    "code": "SEARCH_ERROR",
    "message": "搜索服务暂时不可用",
    "details": "Connection timeout"
  }
}
```

### 9.3 日志配置
```javascript
// Winston日志配置
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```