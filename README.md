# 洛恩工具网 (LuoEn Tools)

一个专注产品经理的工作资源导航站，包含工作资源导航和 PM 面经两大核心模块。

## 功能概览

### 1. 首页 (index.html)
- 展示网站核心模块入口
- 显示收录统计（网站数量、分类数量）
- 快速导航到工作资源和 PM 面经

### 2. 工作资源 (work.html)
- **151 个精选网站**，覆盖 16 个分类
- 分类包括：产品社区、数据报告、设计素材、AI 工具、效率工具、图标库、配色字体等
- **实时更新**：支持通过管理面板添加、删除、重命名分类和资源
- **图片预览**：每个资源配有站点预览图
- **搜索功能**：支持全站搜索和分类内搜索
- **标签筛选**：按标签快速筛选资源

### 3. PM 面经 (interview.html)
- **193 道面试题**，覆盖 10 大方向
- 分类包括：通用基础、C端产品、B端产品、电商产品、AI产品、数据分析、增长运营、项目执行、行为面试、**产品设计框架**（新增）
- **精选推荐**：每小时自动刷新推荐题目
- **难度筛选**：基础/进阶/挑战三级难度
- **学习进度**：记录已掌握的题目
- **技能树面板**：展示 PM 核心能力体系
- **随机一题**：快速进入练习模式

### 4. 管理后台 (work.html 内置)
通过右上角入口进入，提供以下管理功能：

| 功能 | API 端点 | 说明 |
|------|---------|------|
| 添加资源 | POST /api/add-resource | 添加新网站到指定分类 |
| 新建分类 | POST /api/add-category | 创建新的资源分类 |
| 重命名分类 | POST /api/rename-category | 修改分类名称和图标 |
| 重排分类顺序 | POST /api/reorder-categories | 调整分类排列顺序 |
| 删除分类 | POST /api/delete-category | 删除整个分类（含所有资源） |
| 上传图片 | POST /api/upload-image | 上传资源预览图片 |
| 获取分类列表 | GET /api/categories | 获取当前所有分类 |

## 快速开始

### 环境要求
- Node.js >= 14.0.0

### 启动命令
```bash
cd luoen-tools
npm install   # 首次运行需要
npm start    # 或 node server.js
```

### 访问地址
- 工作资源：http://localhost:3000/work.html
- PM 面经：http://localhost:3000/interview.html
- 首页：http://localhost:3000/

## 工作资源实时更新

### 添加新资源
```javascript
// 通过管理面板操作，或调用 API：
fetch('/api/add-resource', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: '资源名称',
    url: 'https://example.com',
    desc: '资源描述',
    cat: '分类名称',
    tags: ['标签1', '标签2'],
    img: 'images/xxx.png'  // 可选
  })
});
```

### 新建分类
```javascript
fetch('/api/add-category', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    cat: '新分类名称',
    icon: '🆕'  // emoji 图标
  })
});
```

### 上传预览图片
```javascript
const formData = new FormData();
formData.append('image', fileInput.files[0]);
fetch('/api/upload-image', {
  method: 'POST',
  body: formData
});
```

**特点：所有更改直接写入 `js/data.js`，无需重启服务，刷新页面即可看到更新。**

## 技术架构

### 前端
- **纯原生 JavaScript**：无框架依赖，轻量快速
- **CSS**：原生 CSS 变量 + Flexbox/Grid 布局
- **无构建工具**：直接运行，零配置

### 后端
- **Node.js 原生 API**：使用 `http`、`fs`、`path`、`url` 等原生模块
- **RESTful API**：通过 `/api/*` 提供数据操作接口
- **静态文件服务**：内置静态文件服务器，支持 SPA 路由

### 数据存储
- **工作资源**：`js/data.js`（JavaScript 对象格式，Git 友好）
- **面试题库**：`js/interview-data.js`（JavaScript 对象格式）
- **用户上传图片**：`images/user/` 目录

### 项目结构
```
luoen-tools/
├── index.html          # 首页
├── work.html           # 工作资源页面
├── interview.html      # PM 面经页面
├── server.js          # Node.js 服务器（含 REST API）
├── package.json       # 项目配置
├── css/
│   ├── style.css      # 全局样式
│   ├── admin.css      # 管理后台样式
│   └── interview.css  # 面经页面样式
├── js/
│   ├── data.js            # 工作资源数据
│   ├── interview-data.js  # 面试题库数据
│   ├── main.js            # 首页和工作资源前端逻辑
│   ├── admin.js           # 管理后台逻辑
│   └── interview.js       # 面经页面逻辑
└── images/
    ├── document_image_*.png  # 语雀导出的资源图片
    └── user/                # 用户上传的图片
```

### API 设计
服务器监听端口 3000，提供以下 API：

| 端点 | 方法 | 功能 |
|------|------|------|
| `/api/categories` | GET | 获取所有分类 |
| `/api/add-resource` | POST | 添加资源 |
| `/api/add-category` | POST | 新建分类 |
| `/api/rename-category` | POST | 重命名分类 |
| `/api/reorder-categories` | POST | 重排分类顺序 |
| `/api/delete-category` | POST | 删除分类 |
| `/api/upload-image` | POST | 上传图片 |

## 数据结构

### 工作资源 (workResources)
```javascript
{
  cat: '分类名称',
  icon: '🖼️',
  sites: [
    {
      name: '网站名称',
      url: 'https://example.com',
      desc: '网站描述',
      img: 'images/xxx.png',  // 可选
      tags: ['标签1', '标签2']
    }
  ]
}
```

### 面试题库 (INTERVIEW_QUESTIONS)
```javascript
{
  id: 1,
  cat: 'common',           // 分类 ID
  difficulty: 'easy',      // easy/medium/hard
  hot: true,              // 是否热门
  tags: ['标签1', '标签2'],
  question: '面试题目',
  answer: '答案内容（Markdown格式）'
}
```

## 产品设计框架（新增模块）

2026 年新增的 **100 个产品设计框架** 面试题，覆盖：

| 阶段 | 代表框架 |
|------|---------|
| 用户洞察 | 设计思维、用户旅程地图、同理心地图、JTBD |
| 问题定义 | 5Why、双钻模型、冰山模型、POV陈述 |
| 创意生成 | SCAMPER、六顶思考帽、Crazy 8s、类比思维 |
| 验证测试 | MVP、A/B测试、用户测试、Kano模型 |
| 执行落地 | Sprint、RICE、MoSCoW、用户故事地图 |
| 增长策略 | AARRR、Hook模型、增长飞轮、PMF |
| 系统思维 | 第一性原理、系统思维、约束理论、商业模式画布 |

## 版权说明

- 网站数据来源：Lorne
- 面试题库：持续更新中
- © 2026 洛恩工具网
