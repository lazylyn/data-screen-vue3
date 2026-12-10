<script setup lang="ts">
import { computed } from 'vue'
import CodeBlock from '../components/CodeBlock.vue'
import { menuCategories, docsByMenu, extraMenuLinks, type MenuKey } from '../docs/menu'

const installCode = `npm install @data-screen/vue3
# 使用 DvCharts 时再安装
npm install echarts`

const usageCode = `import { createApp } from 'vue'
import DataScreenVue3 from '@data-screen/vue3'
import '@data-screen/vue3/style.css'

createApp(App).use(DataScreenVue3).mount('#app')`

const features = [
  ['可复用组件', '覆盖边框、装饰、数据组件、ECharts 封装，以及 Loading、背景、按钮、标题栏、弹窗、图标底座、指标卡、地标图层、地图弹窗与整屏布局。'],
  ['按需引入', '每个组件独立目录、独立 install，支持全量注册或 import { DvBorderBox8 }。'],
  ['TypeScript', '完整的 Props 类型声明，构建时生成 d.ts，编辑器内直接获得提示。'],
  ['纯 SVG/CSS', '边框、装饰、水球、环形图不依赖图表库，颜色通过 props 注入，易改主题。'],
]

const categoryDesc: Record<MenuKey, string> = {
  title: '科技标题栏、页面标题、小标题、标签页与导航标题。',
  border: 'BorderBox、Frame、Panel、HoloCard 等边框与内容框。',
  decoration: '标题下划线、流线、雷达、点阵、律动等装饰。',
  metric: 'KPI 卡、指标徽标、数字翻牌、仪表盘、水球、百分比环与环形图。',
  marker: '标记、坐标点、3D 底座、标题牌与色带标签。',
  dialog: '通用弹窗、事件详情、表单、告警、人员介绍、人脸识别与能耗数据。',
  chart: '饼图、柱状图、折线图、漏斗图、仪表盘、雷达图与 ECharts 封装。',
  data: '胶囊图、锥形柱图、静态排行等数据组件。',
  button: '科幻按钮、玻璃按钮与图标按钮。',
  loading: '局部、父容器与全屏加载状态。',
  scroll: '自动滚动表格。',
  ranking: '自动滚动排行榜。',
  other: '背景、中心旋转、图标底座、面板与全屏容器。',
}

const linkOverride: Partial<Record<MenuKey, string>> = {
  dialog: '/popups',
  scroll: '/components/scroll-board',
  ranking: '/components/scroll-ranking-board',
  other: '/components/frame',
}

const categories = computed(() =>
  menuCategories.map((category) => {
    const docs = docsByMenu(category.key)
    const extras = extraMenuLinks[category.key] ?? []
    return {
      title: category.label,
      desc: categoryDesc[category.key],
      to: linkOverride[category.key] ?? (docs[0] ? `/components/${docs[0].id}` : '/guide'),
      count: `${docs.length + extras.length} 个组件`,
    }
  }),
)

const stats = computed<Partial<Record<MenuKey, number>>>(() => {
  const result: Partial<Record<MenuKey, number>> = {}
  for (const category of menuCategories) {
    result[category.key] =
      docsByMenu(category.key).length + (extraMenuLinks[category.key]?.length ?? 0)
  }
  return result
})

const totalCount = computed(() =>
  menuCategories.reduce((sum, category) => sum + (stats.value[category.key] ?? 0), 0),
)
</script>

<template>
  <div>
    <section class="page-hero">
      <span class="page-hero__eyebrow">VUE 3 · TYPESCRIPT · DATAV STYLE</span>
      <h1>数据大屏组件库</h1>
      <p>
        参照 DataV 的设计思路，为 Vue 3 封装的一套可复用大屏组件。包含边框、装饰、滚动表、数字翻牌、水球、环形图等
        {{ totalCount }} 个组件，支持全量或按需引入，通过 npm 安装即可使用。
      </p>
      <div class="page-actions">
        <router-link to="/borders" class="btn btn--primary">浏览组件</router-link>
        <router-link :to="{ name: 'dashboard' }" target="_blank" class="btn btn--ghost">查看综合大屏 ↗</router-link>
      </div>
    </section>

    <div class="stat-grid">
      <div class="stat-card"><strong>{{ totalCount }}</strong><span>可复用组件</span></div>
      <div class="stat-card"><strong>{{ stats.border }}</strong><span>边框 / 内容框</span></div>
      <div class="stat-card"><strong>{{ stats.marker }}</strong><span>地标组件</span></div>
      <div class="stat-card"><strong>{{ stats.metric }}</strong><span>指标组件</span></div>
    </div>

    <div class="overview-grid">
      <section class="panel-card">
        <h2>安装</h2>
        <CodeBlock :code="installCode" />
        <h2>全量注册</h2>
        <CodeBlock :code="usageCode" />
      </section>

      <section class="panel-card">
        <h2>特性</h2>
        <ul class="feature-list">
          <li v-for="[title, desc] in features" :key="title">
            <b>✓</b>
            <span><strong>{{ title }}</strong>：{{ desc }}</span>
          </li>
        </ul>
      </section>
    </div>

    <div class="section-heading">
      <h2>组件分类</h2>
      <span>共 {{ totalCount }} 个组件</span>
    </div>

    <div class="category-grid">
      <router-link v-for="item in categories" :key="item.to" :to="item.to" class="category-card">
        <strong>{{ item.title }}</strong>
        <p>{{ item.desc }}</p>
        <em>{{ item.count }} →</em>
      </router-link>
    </div>
  </div>
</template>
