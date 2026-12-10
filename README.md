# @data-screen/vue3

参照 [DataV](http://datav.jiaminghi.com/) 实现的 **Vue 3 数据大屏组件库**：边框、装饰、数据组件、ECharts 图表，以及 Loading、动态背景、按钮、标题栏、弹窗、告警/人员卡片、图标底座、指标卡、地标、坐标点、地图弹窗、状态标签、面板容器与整屏布局，共 **98 个组件**。使用 TypeScript + Vite 构建，产物包含 ESM / CJS / 类型声明，支持全量注册或按需引入。

配套一个 DataV 风格的 **组件文档站**，包含每个组件的实时示例、代码片段与 API 表格。

![组件文档站](docs/doc-overview.png)

![综合大屏示例](docs/doc-dashboard.png)

![整屏模板示例](docs/doc-template.png)

## 特性

- **62 个可复用组件**：13 种边框、12 种装饰、滚动表 / 排行、数字翻牌、水球、百分比环、活跃环形图、胶囊图、锥形柱图、指标卡、饼图、柱状图、折线图、漏斗图、仪表盘、雷达图、ECharts 封装，以及 Loading、背景、按钮、边框、标题栏、弹窗、告警/人员卡片、图标底座、地标、地标图层、地图弹窗、状态标签、中心旋转、面板容器、整屏布局与全屏容器。
- **纯 SVG / CSS 动效**：边框、装饰、水球、环形图不依赖图表库，体积小、颜色可配置。
- **TypeScript 类型完整**：每个组件导出 Props 类型，构建时生成 `.d.ts`。
- **按需引入**：每个组件独立目录、独立 `install`，也可 `import { DvBorderBox8 }` 单独使用。
- **文档站**：参照 DataV guide 的左侧逐个组件导航，每个组件独立路由，含实时示例、可复制代码、API 表格与上一页 / 下一页。
- **ECharts 可选**：仅 `DvCharts` 使用 echarts，且通过动态 `import()` 按需加载。

![组件详情页](docs/doc-detail-border.png)

## 目录结构

```
公共组件/
├─ packages/data-screen-vue3/         # 组件库源码
│  ├─ src/components/                 # 62 个组件（独立目录 + 类型）
│  ├─ src/shared/                     # 颜色、格式化、尺寸监听、install 等工具
│  ├─ tests/                          # Vitest + @vue/test-utils，80 个用例
│  └─ vite.config.ts                  # Vite library 模式 + d.ts 生成
├─ examples/playground/               # 组件文档站 + 综合大屏示例
│  ├─ src/layouts/DocsLayout.vue      # 文档站布局（逐个组件侧边栏 / 顶栏）
│  ├─ src/views/                      # 概览、安装指南、组件详情、分类总览、大屏
│  ├─ src/docs/registry.ts            # 60 个组件的文档元数据（示例 / 代码 / API）
│  └─ src/components/                 # DemoCard、CodeBlock、PropsTable
├─ docs/                              # README 截图
├─ dist-artifacts/                    # npm pack 产物（*.tgz）
└─ README.md
```

## 快速开始

### 安装

```bash
npm install @data-screen/vue3
# 使用 DvCharts 时再安装
npm install echarts
```

### 全量注册

```ts
// main.ts
import { createApp } from 'vue'
import DataScreenVue3 from '@data-screen/vue3'
import '@data-screen/vue3/style.css'
import App from './App.vue'

createApp(App).use(DataScreenVue3).mount('#app')
```

### 按需引入

```vue
<script setup lang="ts">
import { DvBorderBox8, DvDigitalFlop } from '@data-screen/vue3'
import '@data-screen/vue3/style.css'
</script>

<template>
  <DvBorderBox8 :color="['#00c2ff', '#7cf5ff']">
    <DvDigitalFlop :value="128456" :font-size="36" suffix=" 人次" />
  </DvBorderBox8>
</template>
```

> 样式为组件级 scoped 样式，统一打包进 `style.css`，全量或按需引入都只需引入一次。

## 组件总览（62 个）

### 全屏容器（1）

| 组件 | 说明 |
| --- | --- |
| `DvFullScreenContainer` | 按 1920×1080 设计稿等比缩放，监听容器尺寸自动适配任意分辨率 |

### 边框 BorderBox（13）

| 组件 | 说明 |
| --- | --- |
| `DvBorderBox1` | 细线 + 四角高亮，基础款 |
| `DvBorderBox2` | 细线 + 四角方块节点 + 内发光 |
| `DvBorderBox3` | 四边流光沿边框循环移动 |
| `DvBorderBox4` | 斜切角双线框 |
| `DvBorderBox5` | 双层线框 + 顶部高光 |
| `DvBorderBox6` | 四角与四边中点共 8 个菱形节点 |
| `DvBorderBox7` | 对角斜切 + 顶部强调光条 |
| `DvBorderBox8` | 科技感角括号 + 边缘渐变线 |
| `DvBorderBox9` | HUD 角标、中心刻度与内层虚线 |
| `DvBorderBox10` | 角括号 + 自上而下的扫描线 |
| `DvBorderBox11` | 流动虚线边框 + 四角实心块 |
| `DvBorderBox12` | 四角辉光 + 顶部菱形缺口 |
| `DvBorderBox13` | 圆角渐变边框，适合卡片式面板 |

### 装饰 Decoration（12）

| 组件 | 说明 |
| --- | --- |
| `DvDecoration1` | 标题下划线：虚线 + 中心脉冲圆点 |
| `DvDecoration2` | 折线流光：高亮线段沿路径移动 |
| `DvDecoration3` | 同心圆环：三层虚线环反向旋转 |
| `DvDecoration4` | 粒子流线：多个光点沿直线循环 |
| `DvDecoration5` | 点阵闪烁：行列点阵随机律动 |
| `DvDecoration6` | 旋转方环：三层菱形依次旋转 |
| `DvDecoration7` | 箭头律动：雪佛龙箭头依次点亮 |
| `DvDecoration8` | 旋转弧：多段弧线不同速度旋转 |
| `DvDecoration9` | 雷达扫描：扇形扫描线 + 目标闪烁 |
| `DvDecoration10` | 柱状律动：均衡器式音量条 |
| `DvDecoration11` | 波浪流光：正弦波 + 流动高亮 |
| `DvDecoration12` | 轨道环绕：双轨道光点旋转 |

### 数据组件（16）

| 组件 | 说明 |
| --- | --- |
| `DvScrollBoard` | 自动滚动表格，支持表头、序号、列宽、对齐、行点击、自定义单元格 |
| `DvScrollRankingBoard` | 自动滚动排行，带进度条、名次徽标、数值格式化 |
| `DvRankingList` | 静态排行：大序号、徽章、进度条多种样式 |
| `DvDigitalFlop` | 数字翻牌，easeOut 动画、千分位、前后缀、自定义 formatter |
| `DvWaterLevelPond` | 水球图，支持圆形 / 矩形 / 圆角矩形、多层波浪 |
| `DvPercentPond` | 百分比圆环，带进度动画 |
| `DvActiveRingChart` | 多扇区环形图，自动轮播高亮、图例、中心信息 |
| `DvCapsuleChart` | 胶囊条形图，按最大值归一化 |
| `DvConicalColumnChart` | 锥形柱图，CSS 3D 渐变质感 |
| `DvStatCard` | KPI 指标卡：标题、数值、单位、趋势与四角高亮 |
| `DvPieChart` | 饼图 / 环图：环形、实心、玫瑰图、环心总量与图例 |
| `DvBarChart` | 柱状 / 条形图：纵向、横向、渐变柱体与数值标签 |
| `DvLineChart` | 折线 / 面积图：多系列、平滑曲线、渐变面积 |
| `DvFunnelChart` | 漏斗图：自动降序、层级配色与内部标签 |
| `DvGaugeChart` | 仪表盘：圆弧进度、中心数值、标题与单位 |
| `DvRadarChart` | 雷达图：多指标、多系列、面积填充与图例 |

### 图表（1）

| 组件 | 说明 |
| --- | --- |
| `DvCharts` | ECharts 封装：自动 resize、loading、主题、点击事件、实例透出、动态加载 |

### 其他（20）

| 组件 | 说明 |
| --- | --- |
| `DvLoading` | 加载状态：旋转图标 + 文案，支持局部、父容器绝对定位与全屏遮罩 |
| `DvBackground` | 动态背景：canvas 雨滴、虚线流光、网格与中心辉光，支持默认插槽 |
| `DvButton` | 科幻切角按钮：发光、hover 扫光、5 种配色与尺寸 |
| `DvFrame` | 8 种科技边框 / 内容框：双线角框、切角、非对称、底标签、分段、点线、网格、角括号 |
| `DvTitleBar` | 科技标题栏 8 种风格：tech / arrow / capsule / line / gradient / main / nav / glow |
| `DvDialog` | 科技弹窗：四角高亮、遮罩、ESC 关闭、4 种配色与 header / footer 插槽 |
| `DvIconFrame` | 图标底座：3D 圆台、六边形、圆环三种形态，图标走默认插槽 |
| `DvMarker` | 地图标记：pin / 菱形 / 条形 / 圆点，5 种状态色与呼吸光圈 |
| `DvMarkerLayer` | 点位图层：按百分比坐标摆放多个地标，支持点击事件 |
| `DvMapPopup` | 地图弹窗：标题、状态、信息行与关闭按钮，按坐标定位 |
| `DvIndicatorCard` | 指标卡：9 种布局，图标、主数值、副指标与趋势 |
| `DvMetricBadge` | 指标徽标：图标 + 数值 + 标签的紧凑组合 |
| `DvStatusTag` | 状态标签：带图标的科技风状态标识 |
| `DvAlertCard` | 告警卡片：等级、标题、详情与操作区 |
| `DvPersonCard` | 人员卡片：头像、姓名、证件与字段列表 |
| `DvBadge` | 状态标签：normal / success / warning / danger / info，支持圆点与尺寸 |
| `DvCenterRotate` | 中心球体 + 3D 旋转轨道 + 四周百分比指标 |
| `DvPanel` | 5 种面板：内发光、半透明、标题栏、四角边框、切角面板 |
| `DvScreenLayout` | 整屏布局：header / 左 / 中 / 右 / footer 插槽，标题放在标题区 |
| `DvFullScreenContainer` | 按 1920×1080 设计稿等比缩放，自动适配任意分辨率 |

## 组件文档站

`examples/playground` 是参照 DataV guide 实现的组件文档站：左侧按「边框 / 装饰 / 数据组件 / 图表」逐个列出组件，每个组件都有独立路由、实时示例、代码片段与 API 表格。

```bash
npm run demo:dev
# http://127.0.0.1:5173/
```

| 路由 | 内容 |
| --- | --- |
| `/` | 概览、安装、组件分类 |
| `/guide` | 安装 & 快速开始 |
| `/guide#fullscreen` | 全屏容器 DvFullScreenContainer 说明 |
| `/components/border-box-1` ~ `border-box-13` | 13 个边框组件详情页 |
| `/components/decoration-1` ~ `decoration-12` | 12 个装饰组件详情页 |
| `/components/scroll-board` 等 | 8 个数据组件详情页 |
| `/components/charts` | ECharts 封装详情页 |
| `/components/loading` | Loading 加载组件详情页 |
| `/components/button` | 科幻按钮详情页 |
| `/components/background` | 动态背景详情页 |
| `/components/center-rotate` | 中心旋转详情页 |
| `/components/panel` | 面板容器详情页 |
| `/components/title-bar` | 科技标题栏详情页 |
| `/components/dialog` | 科技弹窗详情页 |
| `/components/icon-frame` | 图标底座详情页 |
| `/components/frame` | 科技边框详情页 |
| `/components/stat-card` | KPI 指标卡详情页 |
| `/components/pie-chart` | 饼图 / 环图详情页 |
| `/components/bar-chart` | 柱状 / 条形图详情页 |
| `/components/ranking-list` | 静态排行详情页 |
| `/components/line-chart` | 折线 / 面积图详情页 |
| `/components/funnel-chart` | 漏斗图详情页 |
| `/components/gauge-chart` | 仪表盘详情页 |
| `/components/radar-chart` | 雷达图详情页 |
| `/template` | 整屏模板：标题 / 指标 / 图表 / 告警分区示例 |
| `/borders`、`/decorations`、`/data`、`/charts` | 分类总览页 |
| `/dashboard` | 1920×1080 综合大屏演示 |

## 常用示例

### 滚动表格

```vue
<DvScrollBoard
  :header="['时间', '位置', '类型', '状态']"
  :data="alerts"
  :row-num="6"
  :row-height="40"
  :wait-time="2200"
  show-index
  @row-click="handleRowClick"
>
  <template #cell="{ row, column }">
    <span v-if="column === 3" class="status">{{ row[3] }}</span>
    <template v-else>{{ row[column] }}</template>
  </template>
</DvScrollBoard>
```

### 数字翻牌

```vue
<DvDigitalFlop :value="128456.78" :decimals="2" prefix="¥" suffix=" 元" :duration="1200" />
```

### 水球 + 百分比环

```vue
<DvWaterLevelPond :value="68" :wave-count="3" />
<DvPercentPond :value="86" color="#00e4a1" />
```

### ECharts 折线图

```vue
<script setup lang="ts">
import type { EChartsOption } from 'echarts'

const option: EChartsOption = {
  xAxis: { type: 'category', data: ['00:00', '06:00', '12:00', '18:00'] },
  yAxis: { type: 'value' },
  series: [{ type: 'line', smooth: true, data: [320, 980, 1560, 1240] }],
}
</script>

<template>
  <DvCharts :option="option" />
</template>
```

## 与 DataV 的差异

| 维度 | DataV（Vue 2） | 本库（Vue 3） |
| --- | --- | --- |
| 组件注册 | `Vue.use` + 全局组件 | 每个组件自带 `install`，支持全量 / 按需 |
| 配置方式 | `:config="{ data: [...] }"` | 扁平 props（`data`、`row-num`、`wait-time`…） |
| 样式 | less 全局样式 | scoped CSS + CSS 变量，避免污染 |
| 主题 | `colors` 配置 | `color` / `colors` props，边框支持双色渐变 |
| 图表 | 内置 echarts | `echarts` 作为可选 peer，`DvCharts` 动态加载 |
| 覆盖范围 | 13 边框、12 装饰、地图 / 飞线等 | **13 边框、12 装饰全覆盖**；8 个常用数据组件 + ECharts 封装；地图 / 飞线暂未内置，可用 `DvCharts` 扩展 |

## 本地开发

要求 Node.js ≥ 18.18（Vite 5），npm ≥ 9。

```bash
npm install          # 安装工作区依赖
npm run build        # 构建组件库（vue-tsc + vite build）
npm run test         # 80 个单元测试
npm run typecheck    # 仅类型检查
npm run pack         # 构建并生成 dist-artifacts/data-screen-vue3-1.0.0.tgz
npm run demo:install # pack + 在文档站工程中 npm install 该 tarball
npm run demo:dev     # 启动文档站（http://127.0.0.1:5173）
npm run demo:build   # 构建文档站
```

## 发布到 npm

```bash
# 1. 确认包名可用（scope 需已在 npm 账号下创建）
npm whoami

# 2. 检查将发布的内容
npm pack ./packages/data-screen-vue3 --dry-run

# 3. 登录并发布
npm login
cd packages/data-screen-vue3
npm publish --access public
```

发布后即可在任意项目：

```bash
npm install @data-screen/vue3
```

私有 registry 配置：

```ini
@data-screen:registry=https://your-registry.example.com/
//your-registry.example.com/:_authToken=${NPM_TOKEN}
```

## 兼容性与说明

- Vue `^3.3`，现代浏览器（Chrome / Edge 90+，支持 `ResizeObserver`、CSS `mask-image`、`clip-path`）。
- `DvFullScreenContainer` 监听容器尺寸并等比缩放，无需手动计算。
- `DvCharts` 通过 `import('echarts')` 动态加载，未使用图表的页面不会引入 echarts；使用前需安装 `echarts@^5.4`。
- SVG 内的渐变 / clipPath id 均按组件实例生成，多实例共存不会冲突。
- 单元测试覆盖边框、装饰、滚动表、数字翻牌、水球、环形图、全屏容器与插件注册。

## License

MIT
