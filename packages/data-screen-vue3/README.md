# @data-screen/vue3

Vue 3 数据大屏组件库（参照 DataV 设计），共 **98 个组件**，提供边框、装饰、数据组件、图表、标题栏、弹窗、地标、指标卡与整屏布局等能力，支持全量注册或按需引入。

## 安装

```bash
npm install @data-screen/vue3
# 使用图表组件时再安装 echarts
npm install echarts
```

## 使用

```ts
import { createApp } from 'vue'
import DataScreenVue3 from '@data-screen/vue3'
import '@data-screen/vue3/style.css'

createApp(App).use(DataScreenVue3).mount('#app')
```

按需引入：

```ts
import { DvBorderBox8, DvStatCard, DvLineChart, DvScreenLayout } from '@data-screen/vue3'
```

## 组件

- 全屏容器：`DvFullScreenContainer`
- 边框：`DvBorderBox1` ~ `DvBorderBox13`
- 装饰：`DvDecoration1` ~ `DvDecoration12`
- 数据组件：`DvScrollBoard`、`DvScrollRankingBoard`、`DvRankingList`、`DvDigitalFlop`、`DvWaterLevelPond`、`DvPercentPond`、`DvActiveRingChart`、`DvCapsuleChart`、`DvConicalColumnChart`、`DvStatCard`、`DvPieChart`、`DvBarChart`、`DvLineChart`、`DvFunnelChart`、`DvGaugeChart`、`DvRadarChart`、`DvStackedBarChart`、`DvAreaChart`、`DvScatterChart`、`DvDonutStat`、`DvProgressList`、`DvMetricGrid`、`DvWeatherCard`
- 指标：`DvMetricBadge`、`DvMetricRow`、`DvMetricTable`、`DvRiskTag`、`DvStatusTag`
- 标题：`DvTitleBar`、`DvPageTitle`、`DvSectionTitle`、`DvTitleTabs`、`DvTitleNav`、`DvSmallTitle`、`DvBannerTitle`、`DvCompanyTitle`
- 地标：`DvMarker`、`DvPointMarker`、`DvPlate`、`DvLabel`、`DvPedestal`、`DvBadge`、`DvMapPopup`
- 弹窗：`DvDialog`、`DvAlertCard`、`DvPersonCard`、`DvEventPopup`、`DvFormPopup`、`DvWarningPopup`、`DvProfilePopup`、`DvFacePopup`、`DvEnergyPopup`、`DvMapPopup`、`DvMetricTable`、`DvStatusTag`、`DvRiskTag`、`DvSteps`、`DvResult`
- 通用 UI：`DvLoading`、`DvBackground`、`DvButton`、`DvFrame`、`DvIconFrame`、`DvCenterRotate`、`DvPanel`、`DvScreenLayout`、`DvHoloCard`、`DvAuroraBackground`、`DvPulseRadar`

## 类型

所有组件均导出 Props 类型，例如：

```ts
import type { ScrollBoardProps, PieChartProps, LineChartProps, FrameProps, DialogProps } from '@data-screen/vue3'
```

## License

MIT
