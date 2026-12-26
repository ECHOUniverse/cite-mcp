<p align="center">
  <h1 align="center">cite-mcp 📄</h1>
  <p align="center"><b>学术论文研究 MCP 服务器</b></p>
  <p align="center"><a href="README.md">🇬🇧 English</a></p>
</p>

[![License: MITNC-1.1](https://img.shields.io/badge/License-MITNC--1.1-red.svg)](LICENSE)

<p align="center">
  <a href="#-什么是-mcp">什么是 MCP？</a> •
  <a href="#-功能特色">功能特色</a> •
  <a href="#-快速开始">快速开始</a> •
  <a href="#-配置说明">配置说明</a> •
  <a href="#-客户端配置">客户端配置</a> •
  <a href="#-工具列表">工具列表</a> •
  <a href="#-常见问题">常见问题</a>
</p>

---

## 🤔 什么是 MCP？

**MCP（Model Context Protocol，模型上下文协议）** 是 Anthropic 提出的开放协议，用于将 AI 助手（如 Claude）与外部工具和数据源连接起来。

可以把它理解为 **AI 的 USB-C 接口** —— 一套标准接口，让任何兼容 MCP 的 AI 客户端都能接入你的工具：

```
┌──────────────────┐       ┌───────────────────────┐
│   AI 助手         │ ◄─MCP─►  本 MCP 服务器        │
│  (Claude 等)      │       │  (cite-mcp)          │
└──────────────────┘       └───────────────────────┘
                                     │
                    ┌────────────────┼────────────────┐
                    ▼                ▼                ▼
             Semantic Scholar   OpenAlex          Crossref
             (2亿+ 论文)        (2.5亿+ 学术作品)   (1.5亿+ DOI 记录)
```

这个服务器提供 **学术论文研究能力** —— 跨数据库搜索论文、获取详细论文信息、发现相关论文、格式化引文 —— 全部通过自然语言对话完成。

---

## ✨ 功能特色

| 功能 | 数据源 | 说明 |
|------|--------|------|
| 🔍 **多源搜索** | Semantic Scholar + OpenAlex + Crossref | 聚合搜索，自动去重 |
| 📖 **论文详情** | 合并 3 个数据源 | 标题、作者、摘要、参考文献、引用数 — 可选完整被引/参考文献列表 |
| 🎯 **论文推荐** | Semantic Scholar | 基于已知论文发现相关文献 |
| 📊 **文献分析** | Semantic Scholar + OpenAlex + Crossref | 横向对比概览表 + 每篇文献总结和数据表 + 领域趋势统计 |
| 📝 **引文格式化** | — | APA 7th / MLA 9th / GB/T 7714-2015 / BibTeX / Elsevier 三段式报告 — 单篇可选 Crossref/S2 格式化来源 |
| ✍️ **文本引文** | Semantic Scholar + OpenAlex + Crossref | 自动为文本插入引文，输出三段式报告（正文引用 → 参考文献 → 引文说明） |
| 👤 **作者搜索** | Semantic Scholar + OpenAlex | 按姓名查找作者 — 所属机构、论文数、引用数、h 指数 |
| 🏷️ **主题分类** | OpenAlex | 将关键词映射到主题层级（领域 / 学科 / 子学科） |
| 💰 **资助方论文** | Crossref | 查找资助方及其资助的研究成果 |

---

## 🚀 快速开始

### 方式一：npx（推荐 — 无需安装）

```bash
npx cite-mcp
```

首次运行时 npm 会自动下载并缓存。然后在 MCP 客户端中配置：

```json
{
  "mcpServers": {
    "cite-mcp": {
      "command": "npx",
      "args": ["cite-mcp"],
      "env": {
        "S2_API_KEY": "你的密钥",
        "OPENALEX_MAILTO": "你的邮箱@example.com",
        "OPENALEX_API_KEY": "你的openalex密钥",
        "CROSSREF_MAILTO": "你的邮箱@example.com"
      }
    }
  }
}
```

> 💡 `env` 字段为可选 — 不配置任何 API Key 也能正常使用。

### 方式二：全局安装

```bash
npm install -g cite-mcp
cite-mcp
```

MCP 客户端配置：

```json
{
  "mcpServers": {
    "cite-mcp": {
      "command": "cite-mcp",
      "args": [],
      "env": {
        "S2_API_KEY": "你的密钥",
        "OPENALEX_MAILTO": "你的邮箱@example.com",
        "CROSSREF_MAILTO": "你的邮箱@example.com"
      }
    }
  }
}
```

### 方式三：从源码构建

<details>
<summary>点击展开 — 克隆仓库本地编译</summary>

### 环境要求

- **Node.js** ≥ 18（推荐 22+）
  - 检查版本：`node --version`
  - 下载地址：[nodejs.org](https://nodejs.org/)
- **npm**（安装 Node.js 时会自动附带）
  - 检查版本：`npm --version`

### 第一步：克隆 & 安装

```bash
# 克隆仓库
git clone https://github.com/ECHOUniverse/cite-mcp.git
cd cite-mcp

# 进入 MCP 服务器目录并安装依赖
cd mcp-server
npm install

# 编译 TypeScript 源码
npm run build
```

> ✅ **验证**: 编译后确认 `dist/index.js` 已生成。

### 第二步：配置环境变量（可选）

复制示例环境变量文件：

```bash
cp .env.example .env
```

编辑 `.env` 填入你的 API Key：

| 变量 | 必须？ | 作用 |
|------|--------|------|
| `S2_API_KEY` | 否 | 提升 Semantic Scholar 调用频率（见 [API Keys](#-api-keys)） |
| `OPENALEX_MAILTO` | 否 | 启用 OpenAlex 礼貌池（更高频率限制） |
| `OPENALEX_API_KEY` | 否 | OpenAlex API Key，更高频率限制（免费申请：openalex.org/account） |
| `CROSSREF_MAILTO` | 否 | 启用 Crossref 礼貌池（更高频率限制） |

**不配置任何 Key 也能正常使用**，默认频率限制对日常使用已经足够。

### 第三步：注册到 MCP 客户端

项目根目录提供了配置文件模板（`.mcp.json.example`），各客户端配置方式如下：

</details>

### 方式四：HTTP 传输（Streamable HTTP）

如果客户端通过 HTTP 而非 stdio 连接，可以使用包内置的无状态 HTTP 服务器：

```bash
# 全局安装后（源码构建则用 npm run start:http）
cite-mcp-http
```

- 端点：`POST http://localhost:3000/mcp`
- 端口：`PORT` 环境变量（默认 `3000`）
- 无状态、无会话 —— 每个请求相互独立

客户端配置：

```json
{
  "mcpServers": {
    "cite-mcp-http": {
      "url": "http://localhost:3000/mcp"
    }
  }
}
```

### MCP 客户端配置

<details>
<summary><b>Claude Code（命令行）</b></summary>

推荐使用 npx：

```json
{
  "mcpServers": {
    "cite-mcp": {
      "command": "npx",
      "args": ["cite-mcp"],
      "env": {
        "S2_API_KEY": "你的密钥",
        "OPENALEX_MAILTO": "你的邮箱@example.com",
        "CROSSREF_MAILTO": "你的邮箱@example.com"
      }
    }
  }
}
```

或全局安装：
```json
{
  "mcpServers": {
    "cite-mcp": {
      "command": "cite-mcp",
      "args": [],
      "env": {
        "S2_API_KEY": "你的密钥",
        "OPENALEX_MAILTO": "你的邮箱@example.com",
        "CROSSREF_MAILTO": "你的邮箱@example.com"
      }
    }
  }
}
```

或本地构建：
```bash
cp .mcp.json.example .mcp.json
# 编辑 .mcp.json，将路径替换为你机器上的实际路径
```
</details>

<details>
<summary><b>Claude Desktop 桌面版</b></summary>

编辑 `claude_desktop_config.json`（通过 Claude Desktop → 设置 → 开发者 打开）：

```json
{
  "mcpServers": {
    "cite-mcp": {
      "command": "npx",
      "args": ["cite-mcp"],
      "env": {
        "S2_API_KEY": "你的密钥",
        "OPENALEX_MAILTO": "你的邮箱@example.com",
        "CROSSREF_MAILTO": "你的邮箱@example.com"
      }
    }
  }
}
```
</details>

<details>
<summary><b>Cursor / Windsurf / 其他 MCP 客户端</b></summary>

| 字段 | 值 |
|------|-----|
| 命令 (Command) | `npx` |
| 参数 (Arguments) | `["cite-mcp"]` |
| 环境变量 (env) | `S2_API_KEY`, `OPENALEX_MAILTO`, `CROSSREF_MAILTO`（均为可选） |
</details>

<details>
<summary><b>VS Code（GitHub Copilot + MCP）</b></summary>

需要 VS Code Insiders。在 VS Code 设置 (`settings.json`) 中配置：

```json
{
  "github.copilot.advanced": {
    "mcpServers": {
      "cite-mcp": {
        "command": "npx",
        "args": ["cite-mcp"],
        "env": {
          "S2_API_KEY": "你的密钥",
          "OPENALEX_MAILTO": "你的邮箱@example.com",
          "CROSSREF_MAILTO": "你的邮箱@example.com"
        }
      }
    }
  }
}
```
</details>

### 第四步：试试看！

配置完成后，直接对你的 AI 助手说：

> *"帮我搜索 transformer attention mechanism 相关的论文"*
> *"查看 DOI 为 10.1000/xyz123 的论文详情"*
> *"推荐与这篇论文相关的研究"*
> *"用 APA 格式格式化这篇论文的引用"*

---

## 🔧 配置说明

API Keys **完全可选**。不配置也能正常使用，只是频率限制较低。

### 配置方式（优先级从高到低）

**方式一：MCP 客户端 `env` 字段（推荐）**

```json
{
  "mcpServers": {
    "cite-mcp": {
      "command": "npx",
      "args": ["cite-mcp"],
      "env": {
        "S2_API_KEY": "你的密钥",
        "OPENALEX_MAILTO": "你的邮箱@example.com",
        "OPENALEX_API_KEY": "你的openalex密钥",
        "CROSSREF_MAILTO": "你的邮箱@example.com"
      }
    }
  }
}
```

**方式二：全局 `.cite-mcp.env`（一次配置，所有项目生效）**

```bash
cat > ~/.cite-mcp.env << 'EOF'
S2_API_KEY=你的密钥
OPENALEX_MAILTO=你的邮箱@example.com
CROSSREF_MAILTO=你的邮箱@example.com
EOF
```

**方式三：项目 `.env`（仅当前项目）**

```bash
cp .env.example .env
# 编辑 .env 填入你的密钥
```

### 优先级

高优先级的来源会覆盖低优先级的同名字段。同一变量，**最先提供值**的来源生效：

1. MCP 客户端 `env` 字段（最高）
2. `~/.cite-mcp.env`（全局）
3. `<项目目录>/.env`（项目根目录）
4. `cwd/.env`（工作目录）

### 环境变量一览

| 变量 | 服务 | 频率限制 | 获取方式 |
|------|------|---------|---------|
| `S2_API_KEY` | Semantic Scholar | 100 请求/秒（无 Key 仅 1 请求/秒） | [申请地址](https://www.semanticscholar.org/product/api) |
| `OPENALEX_MAILTO` | OpenAlex | 礼貌池，约快 10 倍 | — 任意邮箱 |
| `OPENALEX_API_KEY` | OpenAlex | 更高频率限制（2025 年起必须） | [免费申请](https://openalex.org/account) |
| `CROSSREF_MAILTO` | Crossref | 礼貌池，约快 10 倍 | — 任意邮箱 |

`PORT` 用于设置 HTTP 传输（`cite-mcp-http`）的端口（默认 `3000`），对 stdio 模式无影响。

### `.env` 文件加载机制

服务器会按以下顺序自动搜索 `.env` 文件（每个找到的文件都会加载，仅补充尚未设置的变量）：

1. `~/.cite-mcp.env`（用户全局配置）
2. `mcp-server/` 目录（项目内部）
3. 当前工作目录

将 `.env` 放在任一位置即可。该文件已在 `.gitignore` 中，不会误提交你的密钥。

---

## 🛠️ 工具列表

所有工具均声明 `outputSchema`，并在 Markdown 文本之外附带 `structuredContent`，客户端可直接对结果做结构化解析。

### 搜索工具

| 工具 | 推荐场景 | 数据源 | 数量限制 |
|------|---------|--------|---------|
| `paper_search` | **大多数用户的首选** — 多源聚合搜索，自动去重；`authorId` 可按 OpenAlex 作者 ID 过滤论文（ID 可由 `author_search` 获得） | all / s2 / openalex / crossref | 默认 10（S2 最大 100，OA/CR 最大 50） |
| `author_search` | 按姓名搜索作者 — 所属机构、论文数、引用数、h 指数 | s2 / openalex / all | 默认 10，最大 100 |
| `paper_funder` | 查找资助方及其资助成果（`funderId` / `funderName` 二选一必填） | Crossref | 默认 20，最大 100 |

**Semantic Scholar 高级查询语法：**

| 语法 | 示例 | 效果 |
|------|------|------|
| `AND` | `transformer AND attention` | 两个词都必须出现 |
| `OR` | `climate OR warming` | 任一词语即可 |
| `NOT` | `GPT NOT chatgpt` | 排除某个词 |
| `"..."` | `"attention mechanism"` | 精确短语匹配 |
| `neuro*` | `neuro*` | 前缀匹配（neural, neuroscience...） |
| `title:` | `title:transformer` | 仅在标题中搜索 |

### 分析工具

| 工具 | 说明 |
|------|------|
| `paper_analysis` | 搜索指定数量的文献，返回横向对比概览表 + 每篇文献的总结和数据性能表，末尾附领域趋势统计（年份趋势、文献类型分布、研究热点）。适合快速文献综述。 |
| `topic_classify` | 将关键词映射到 OpenAlex 主题层级 — `level` 0 = 领域（默认）、1 = 学科、2 = 子学科。返回名称、作品数和 OpenAlex URL。 |

### 详情工具

| 工具 | 输入 | 输出 |
|------|------|------|
| `paper_detail` | DOI / S2 Paper ID / 批量 ID（最多 500 个） | 合并 3 个数据源的详情 + 参考文献。`includeCitations` / `includeReferences` 可获取 Semantic Scholar 完整被引/参考文献列表（`relatedLimit`，默认 10，最大 100） |

### 推荐 & 引文工具

| 工具 | 说明 |
|------|------|
| `paper_recommendations` | 通过 S2 推荐引擎发现相关论文 |
| `citation` | 格式化：APA / MLA / GB/T 7714-2015 / BibTeX / Elsevier 三段式报告。单篇模式支持 `source` 参数：`internal`（默认）/ `crossref`（内容协商，APA/MLA/BibTeX）/ `s2`（BibTeX）—— 不支持时回退内部格式化并附说明 |
| `cite_text` | 文本自动引文：提取论点 → S2优先搜索 → 三段式报告（正文引用 + 参考文献 + 引文说明） |

---

## ❓ 常见问题

<details>
<summary><b>不配置 API Key 能用吗？</b></summary>
<b>完全可以。</b>三个 API（Semantic Scholar、OpenAlex、Crossref）都有免费额度。无 Key 时频率较低，但日常使用完全足够。
</details>

<details>
<summary><b>"node" 命令找不到怎么办？</b></summary>
确保 Node.js 已安装并在 PATH 中：

```bash
# 查找 node 安装位置
which node
# 如果未找到，从 https://nodejs.org/ 安装或使用 nvm：
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.4/install.sh | bash
nvm install 22
```
</details>

<details>
<summary><b>如何参与贡献？</b></summary>
欢迎提交 PR！重大变更请先提 issue 讨论。
</details>

<details>
<summary><b>工具在我的 AI 客户端中不显示</b></summary>
请尝试以下步骤：
1. 完全重启你的 AI 客户端
2. 确认服务器路径使用的是**绝对路径**且正确无误
3. 直接运行 `node /绝对路径/mcp-server/dist/index.js` 检查是否有报错
4. 确认 `npm run build` 已成功执行
</details>

<details>
<summary><b>如何更新？</b></summary>

**npm 更新**（推荐 — npx 或全局安装用户）：
```bash
npm install -g cite-mcp@latest
```

**Git 拉取**（本地构建用户）：
```bash
git pull
cd mcp-server
npm install
npm run build
```
然后重启你的 AI 客户端。
</details>

---

## 📄 许可证

[MITNC-1.1](LICENSE)
