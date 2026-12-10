# @data-screen/vue3

参照 [DataV](http://datav.jiaminghi.com/) 实现的 **Vue 3 数据大屏组件库**，覆盖边框、装饰、指标、地标、弹窗、图表、按钮、加载、轮播表与整屏布局。使用 TypeScript + Vite 构建，产物包含 ESM / CJS / 类型声明与统一样式，支持全量注册或按需引入。

配套一个 DataV 风格的**组件文档站**，每个组件都有独立路由、实时示例、可复制代码与 API 表格。

- 仓库：<https://github.com/lazylyn/data-screen-vue3>
- 版本：`1.0.0`
- 协议：MIT

![组件文档站](docs/doc-overview.png)

## 特性

- **98 个可复用组件**：13 种边框、12 种装饰、10 个图表、9 个标题、9 个指标、13 个弹窗、6 个地标、6 个数据组件，以及按钮、Loading、轮播表等。
- **纯 SVG / CSS 动效**：边框、装饰、水球、环形图、坐标点不依赖图表库，颜色通过 props 注入。
- **TypeScript 类型完整**：每个组件导出 Props 类型，构建时生成 `.d.ts`。
- **按需引入**：每个组件独立目录、独立 `install`，支持 `import { DvBorderBox8 }`。
- **ECharts 可选**：仅 `DvCharts` 及图表组件使用 echarts，通过动态 `import()` 加载；不安装 echarts 也能使用其他组件。
- **整屏能力**：`DvFullScreenContainer` 负责 1920×1080 等比缩放，`DvScreenLayout` 负责标题 / 左 / 中 / 右 / 底部区域。

## 安装

```bash
npm install @data-screen/vue3

# 使用 DvCharts / 图表组件时再安装
npm install echarts
```

peer 依赖：

```json
{
  "vue": "^3.3.0",
  "echarts": "^5.4.0 || ^6.0.0"
}
```

> echarts 为可选 peer 依赖；`DvCharts` 内部动态加载，未安装 echarts 时其余组件不受影响。

## 使用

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

样式统一打包进 `style.css`，全量或按需引入都只需引入一次。

### 整屏布局

```vue
<template>
  <DvFullScreenContainer :width="1920" :height="1080">
    <DvScreenLayout title="智慧城市运行监测中心">
      <template #left>
        <DvStatCard title="今日客流" :value="128456" unit="人次" />
      </template>

      <DvBorderBox8>
        <DvCharts :option="lineOption" />
      </DvBorderBox8>

      <template #right>
        <DvWarningPopup />
      </template>
    </DvScreenLayout>
  </DvFullScreenContainer>
</template>
```

### 玻璃按钮 / 坐标点

```vue
<dv-glass-button text="BUTTON" shape="hex" variant="glass" color="#00c2ff" />

<dv-point-marker :variant="1" label="坐标点" :value="6689" color="#00c2ff" />
```

## 组件分类

| 分类 | 数量 | 内容 |
| --- | --- | --- |
| 标题 | 9 | TitleBar、TechTitle、PageTitle、SectionTitle、SmallTitle、TitleTabs、TitleNav、BannerTitle、CompanyTitle |
| 边框 | 16 | BorderBox1–13、Frame、Panel、HoloCard |
| 装饰 | 12 | 下划线、流光、圆环、粒子、点阵、旋转方环、箭头、雷达、律动等 |
| 指标 | 9 | StatCard、IndicatorCard、MetricBadge、MetricRow、DigitalFlop、GaugeChart、PercentPond、WaterLevelPond、ActiveRingChart |
| 地标 | 6 | Marker、PointMarker、MarkerLayer、Plate、Label、Pedestal |
| 弹窗 | 13 | Dialog、AlertCard、PersonCard、EventPopup、FormPopup、WarningPopup、ProfilePopup、FacePopup、EnergyPopup、MapPopup、StatusTag、MetricTable、RiskTag |
| 图表 | 10 | Charts、Pie / Bar / Line / Area / Funnel / Gauge / Radar / Scatter / StackedBar |
| 数据组件 | 6 | CapsuleChart、ConicalColumnChart、RankingList、RankingPodium、ScrollList、Metric Grid |
| 按钮 | 2 | Button、GlassButton（8 外形 × 3 质感） |
| Loading | 2 | Loading、LoadingBar |
| 轮播表 | 2 | ScrollBoard、ScrollList |
| 排名轮播表 | 3 | ScrollRankingBoard、RankingList、RankingPodium |
| 其他 | 7 | Background、AuroraBackground、CenterRotate、IconFrame、Result、Steps、FullScreenContainer |

> `DvScreenLayout` 作为整屏模板内部布局使用，默认不出现在侧栏菜单中。

## 文档站

```bash
npm install
npm run demo:dev
```

默认地址：`http://127.0.0.1:5173/`

主要路由：

| 路由 | 内容 |
| --- | --- |
| `/` | 概览：分类、数量、安装方式 |
| `/guide` | 安装 / 快速开始 |
| `/components/:id` | 单组件文档：示例、代码、API、上一页 / 下一页 |
| `/popups` | 弹窗总览 |
| `/template` | 整屏模板 |
| `/dashboard` | 1920×1080 综合大屏 |

文档站支持窄屏：侧栏变为抽屉，详情页标题与操作区自动纵向排列。

## 目录结构

```text
公共组件/
├─ packages/data-screen-vue3/          # 组件库
│  ├─ src/components/                  # 98 个组件，独立目录
│  ├─ src/shared/                      # 颜色、格式化、尺寸监听、install
│  ├─ tests/                           # Vitest + @vue/test-utils，101 个用例
│  ├─ dist/                            # 构建产物（ESM / CJS / d.ts / style.css）
│  └─ vite.config.ts                   # Vite library 模式
├─ examples/playground/                # 文档站 + 综合大屏
│  ├─ src/layouts/DocsLayout.vue       # 响应式文档布局
│  ├─ src/views/                       # 概览、指南、组件详情、模板、大屏
│  ├─ src/docs/registry.ts             # 组件文档元数据
│  └─ src/docs/menu.ts                 # 侧栏分类与文档映射
├─ scripts/publish.ps1                 # 带 OTP 的发布脚本
├─ docs/                               # README 截图
└─ README.md
```

## 开发

```bash
npm install

npm run build          # 构建组件库（类型检查 + Vite）
npm run test           # 运行 101 个单元测试
npm run typecheck      # 仅类型检查

npm run demo:dev       # 启动文档站
npm run demo:build     # 构建文档站
npm run pack           # 构建并生成 tgz
```

测试覆盖：

```text
Test Files  13 passed
Tests       101 passed
```

## 发布

```bash
npm login --registry=https://registry.npmjs.org

# 普通发布
npm run publish:lib

# 账号开启 2FA 时
npm run publish:otp
```

发布前会自动执行构建与测试（`prepublishOnly`），并通过 `publishConfig` 固定发布到 npmjs 公共仓库。

发布后验证：

```bash
npm view @data-screen/vue3 version
```

## 相关截图

![综合大屏](docs/doc-dashboard.png)

![整屏模板](docs/doc-template.png)

![边框详情](docs/doc-detail-border.png)

## License

[MIT](./LICENSE)
