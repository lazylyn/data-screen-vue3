# Auto-CLI 自动化开发助手 —— 设计方案

> 版本：v0.1（待确认）
> 日期：2026-12-09
> 定位：一个独立的 Node.js CLI 工具，结合 **规则引擎 + LLM**，自动完成前端样式复查、MySQL 数据库处理、UI 设计生成、Bug 修复与项目测试。

---

## 1. 目标与范围

一条命令覆盖日常开发中的五类重复劳动：

| 能力 | 命令 | 说明 |
| --- | --- | --- |
| 前端样式复查 | `auto review` | 扫描 Vue/CSS/SCSS，规则检查 + AI 审查，输出报告 |
| 数据库处理 | `auto db` | MySQL 建库建表、迁移、SQL 审查、测试数据生成 |
| UI 设计 | `auto ui` | 由 JSON 配置 / 自然语言描述生成页面或大屏布局代码 |
| Bug 修复 | `auto fix` | 收集构建/测试/运行错误，AI 定位并生成补丁，验证后应用 |
| 项目测试 | `auto test` | 运行测试、收集覆盖率、AI 分析失败用例 |

**非目标（ v1 不做）**：多数据库支持（先只做 MySQL）、CI 集成、Web 管理界面、Git 深度操作。

---

## 2. 总体架构

```
┌─────────────────────────────────────────────────────┐
│                    CLI 入口 (commander)              │
│   review │ db │ ui │ fix │ test │ init │ config      │
├──────────────┬──────────────────────────────────────┤
│  规则引擎层   │            AI 编排层                  │
│  stylelint   │  Provider 抽象 (OpenAI 兼容)          │
│  SQL 校验    │  上下文收集器 (文件/错误/配置)         │
│  AST 检查    │  Prompt 模板库                        │
│  测试报告解析 │  补丁生成 / diff 预览 / 安全确认       │
├──────────────┴──────────────────────────────────────┤
│                    核心基础设施                       │
│  配置加载 (auto.config.json + .env)                  │
│  任务运行器 (execa 子进程)                            │
│  报告输出 (终端表格 + JSON/Markdown 文件)             │
│  缓存与增量 (只检查变更文件)                          │
└─────────────────────────────────────────────────────┘
```

设计原则：

1. **规则优先，AI 兜底**：能用确定性规则查出的问题（命名、危险 SQL、lint）不走 LLM，省钱且稳定；LLM 只处理需要理解语义的任务（修复建议、UI 生成、报告解读）。
2. **AI 层可插拔**：未配置 API Key 时所有命令降级为纯规则模式，不报错。
3. **写操作必须确认**：`db migrate`、`fix apply`、`ui generate` 等修改文件/数据库的动作，先展示 diff/SQL 预览，用户确认（`--yes` 跳过）后执行。
4. **增量执行**：review/fix/test 默认只处理 git 变更或上次运行后有变化的文件。

---

## 3. 技术选型

| 项 | 选择 | 理由 |
| --- | --- | --- |
| 运行时 | Node.js ≥ 18.18，ESM | 与现有工作区一致 |
| 语言 | TypeScript 5.x | 类型完整，编译产物发 npm |
| CLI 框架 | commander + 自带交互式确认（@inquirer/prompts） | 轻量、成熟 |
| 子进程 | execa | 调用 npm/vitest/stylelint/mysql 等外部命令 |
| MySQL | mysql2 | Promise API、支持 prepared statement |
| 样式检查 | stylelint（API 方式）+ 自定义规则 | 复用生态，规则可扩展 |
| LLM 客户端 | 自封装 OpenAI 兼容 HTTP 客户端（fetch） | 兼容 OpenAI / DeepSeek / 通义 / 本地 Ollama，零 SDK 依赖 |
| 测试框架适配 | vitest / jest 结果 JSON 解析 | 适配主流项目 |
| 打包 | tsx（开发）+ tsup（发布） | 简单快速 |

---

## 4. 命令设计

### 4.1 `auto init` / `auto config`

- `auto init`：在当前项目生成 `auto.config.json` 与 `.env.example`（LLM_BASE_URL、LLM_API_KEY、LLM_MODEL、DB 连接串等），自动探测项目类型（有无 vue.config / package.json scripts / MySQL 依赖）。
- `auto config set/get/list`：读写配置；API Key 只存 `.env`，不进配置文件。

```jsonc
// auto.config.json 示例
{
  "review": {
    "include": ["src/**/*.{vue,css,scss}"],
    "exclude": ["node_modules", "dist"],
    "rules": ["stylelint", "dark-theme-tokens", "dv-component-usage"]
  },
  "db": {
    "url": "mysql://user:pass@127.0.0.1:3306/myapp",
    "migrationsDir": "migrations",
    "naming": { "table": "snake_case", "column": "snake_case" }
  },
  "test": { "runner": "vitest", "coverage": true },
  "ai": { "enabled": true, "maxTokens": 4096 }
}
```

### 4.2 `auto review` —— 前端样式复查

流程：

1. **收集**：按配置/g git 变更找出待检查文件。
2. **规则检查**（本地，无 AI）：
   - stylelint 标准规则集（可继承项目已有配置）；
   - 自定义规则示例：颜色硬编码（应使用 CSS 变量/主题 token）、`!important` 滥用、z-index 超上限、选择器深度 > 4、scoped 缺失、组件库组件未使用官方 props 类型等。
3. **AI 审查**（可选）：把规则查不出的语义问题（风格不一致、可维护性、响应式隐患）连同代码摘要发给 LLM，输出结构化意见。
4. **输出**：终端按严重级汇总 + 生成 `auto-report/review.md`（或 `--format json`）。
5. `--fix`：对可自动修复项（stylelint --fix 类）直接修复并展示 diff。

### 4.3 `auto db` —— MySQL 处理

子命令：

| 子命令 | 功能 |
| --- | --- |
| `db init` | 按 schema 文件（或实体定义）建库建表，幂等 |
| `db migrate` | 迁移：对比 `migrations/` 与数据库现状，生成并执行 up SQL；`--down` 回滚；执行前展示 SQL 预览 |
| `db review <sql文件>` | SQL 审查：命名规范、缺失索引提示、`SELECT *`、无 WHERE 的 UPDATE/DELETE、DDL 锁表风险、字符集/引擎检查 |
| `db seed` | 按表结构 + 简单faker规则生成测试数据（行数可配，事务包裹可回滚） |
| `db snapshot` | 导出当前 schema 为 SQL/JSON 基线，供 migrate 对比 |

实现要点：连接串来自配置或 `DATABASE_URL` 环境变量；所有 DDL/DML 先预览后执行；迁移文件带时间戳命名与 checksum 校验。

### 4.4 `auto ui` —— UI 设计生成

两种输入模式：

1. **配置模式**：`auto ui generate page.json` —— JSON 描述布局（栅格/分区、组件类型、数据源占位），生成可直接运行的 Vue 页面代码。与现有 `@data-screen/vue3` 组件库深度集成（可选依赖：检测到项目安装了该库时优先用 `DvScreenLayout`、边框、图表组件生成大屏）。
2. **描述模式**：`auto ui "做一个运营数据监控大屏，顶部标题+左侧告警列表+中间地图+右侧图表"` —— LLM 把自然语言转成中间布局 JSON，再走同一生成管线（便于人工修改 JSON 后重新生成）。

输出：`src/views/generated/<name>.vue` + 路由注册片段 + 数据 mock 文件；生成前展示文件清单与预览说明，确认后写入。

### 4.5 `auto fix` —— Bug 修复

闭环流程：

```
收集错误 → 归因分类 → AI 生成补丁 → 预览确认 → 应用 → 复跑验证 → 报告
```

1. **收集**：依次运行（可配置）`typecheck / lint / test / build`，捕获结构化错误（文件、行号、错误码、消息）。
2. **归因**：按错误类型分组（类型错误、断言失败、运行时异常、lint 违规）；同一根因合并。
3. **AI 修复**：对每组错误，收集相关文件片段 + 错误上下文发给 LLM，要求输出 unified diff 补丁（严格 JSON 格式约束）。
4. **安全应用**：展示补丁 diff → 用户确认（`--yes` 跳过）→ 应用；无法生成可靠补丁的只给建议不改动。
5. **验证**：重新运行触发修复的那部分检查，确认错误消失且无新增；结果写入 `auto-report/fix.md`。

### 4.6 `auto test` —— 项目测试

1. 探测测试框架（vitest/jest/mocha），运行 `--reporters json` 等机器可读输出。
2. 解析结果：通过/失败/跳过、耗时、覆盖率。
3. 失败用例交给 AI 分析：给出失败原因假设与修复建议（可衔接 `auto fix`）。
4. 输出终端摘要 + `auto-report/test.md` + JSON；`--watch` 模式支持只跑受影响用例（如可行）。

### 4.7 组合命令

- `auto check`：review + test 一键体检（提交前自查）。
- `auto ci`：输出机器可读 JSON 报告，供流水线使用（v2）。

---

## 5. AI 编排层设计

```
src/ai/
├─ provider.ts        # OpenAI 兼容客户端：baseUrl/apiKey/model 可配，支持超时与重试
├─ context.ts         # 上下文收集器：git diff、文件摘要、错误列表、token 预算裁剪
├─ prompts/           # 各任务 prompt 模板（review / fix / ui / test-analyze）
├─ patch.ts           # diff 解析、校验（只允许改动目标文件）、应用
└─ guard.ts           # 降级策略：无 Key / 超时 / 配额错误 → 跳过 AI 步骤并提示
```

约束：

- 所有 LLM 输出要求 **JSON schema 约束**，解析失败重试一次后降级。
- 发送前做敏感信息处理（.env 内容、连接串密码不进入 prompt）。
- `--no-ai` 全局开关；费用敏感操作（fix/ui）默认需要确认。

---

## 6. 项目结构（独立仓库）

```
auto-cli/
├─ src/
│  ├─ cli.ts               # 入口、命令注册
│  ├─ commands/            # init/config/review/db/ui/fix/test/check
│  ├─ core/                # config、runner(execa)、report、git、cache
│  ├─ rules/               # stylelint 封装 + 自定义样式规则、sql 校验规则
│  ├─ ai/                  # 见上节
│  ├─ db/                  # mysql 连接、迁移引擎、seed、snapshot
│  └─ ui/                  # 布局 JSON schema、代码生成器（vue/大屏模板）
├─ templates/              # ui 生成的代码模板、迁移文件模板
├─ tests/                  # CLI 自身的 vitest 测试
├─ package.json            # bin: { "auto": "./bin/auto.js" }
└─ README.md
```

---

## 7. 里程碑

| 阶段 | 内容 | 产出 |
| --- | --- | --- |
| **M1 骨架** | CLI 框架、config、runner、report；`auto init/config/test` | 可运行测试命令 |
| **M2 复查** | `auto review`（stylelint + 自定义规则 + AI 审查） | 样式复查报告 |
| **M3 数据库** | `auto db init/snapshot/migrate/review/seed` | MySQL 全流程 |
| **M4 修复** | `auto fix` 错误收集→补丁→验证闭环 | 自动修 bug |
| **M5 UI 生成** | `auto ui` JSON 模式 + 描述模式（含大屏组件库集成） | 页面/大屏生成 |
| **M6 打磨** | 增量缓存、`auto check`、README、发布 npm | v1.0 |

---

## 8. 风险与对策

| 风险 | 对策 |
| --- | --- |
| LLM 生成错误代码 | 补丁白名单（只许改目标文件）+ 应用后强制复跑验证 |
| 数据库误操作 | 所有写操作预览 + 确认；migrate 带 checksum 与事务；建议先用测试库 |
| API 成本 | 规则优先；token 预算裁剪；`--no-ai`；本地模型（Ollama）可选 |
| 项目类型多样 | v1 聚焦 Vue3 + TS + vitest 生态（与当前工作区一致），其他框架后续扩展 |

---

## 9. 待确认问题

1. CLI 命令名用 `auto` 可以吗？（包名建议 `@your-scope/auto-cli` 或独立名 `auto-dev-cli`）
2. 项目位置：当前沙箱只能写 `D:\admin\Documents\公共组件` 内。独立项目建议放 `D:\admin\Documents\auto-cli`（需要你批准工作区外写入），或先建在本工作区 `auto-cli\` 子目录、之后整体移走。选哪种？
3. LLM 打算用哪家接口（DeepSeek / OpenAI / 本地 Ollama）？只影响默认配置示例，架构不变。
4. 里程碑顺序是否按 M1→M6？也可以先做你最急的模块（比如 db 或 fix）。