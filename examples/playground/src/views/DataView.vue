<script setup lang="ts">
import { ref } from 'vue'
import {
  DvActiveRingChart,
  DvCapsuleChart,
  DvConicalColumnChart,
  DvDigitalFlop,
  DvPercentPond,
  DvScrollBoard,
  DvScrollRankingBoard,
  DvWaterLevelPond,
} from '@data-screen/vue3'
import DemoCard from '../components/DemoCard.vue'
import PropsTable from '../components/PropsTable.vue'

const kpi = ref(128456)
const water = ref(68)
const percent = ref(86)

function randomizeKpi(): void {
  kpi.value = Math.round(50000 + Math.random() * 160000)
}

function statusClass(status: string): string {
  if (status === '处理中') return 'is-warning'
  if (status === '已办结') return 'is-success'
  if (status === '待处置') return 'is-danger'
  return ''
}

const alerts = [
  ['08:42:16', '滨江路与望江街交叉口', '交通拥堵', '处理中'],
  ['08:39:02', '中央公园东门', '人流密集', '已办结'],
  ['08:35:47', '地铁 2 号线江陵站', '设备离线', '待处置'],
  ['08:31:20', '科技园区 B 座', '消防告警', '处理中'],
  ['08:26:05', '南湖片区 3 号泵站', '水位超限', '已办结'],
  ['08:19:33', '高铁新城北广场', '违规占道', '已办结'],
]

const ranking = [
  { name: '滨江商务区', value: 9860 },
  { name: '中央公园', value: 8420 },
  { name: '高铁新城', value: 7360 },
  { name: '老城步行街', value: 6980 },
  { name: '科技园区', value: 5720 },
  { name: '南湖片区', value: 4360 },
  { name: '西站枢纽', value: 3980 },
]

const ringData = [
  { name: '在线', value: 6420 },
  { name: '离线', value: 860 },
  { name: '告警', value: 320 },
  { name: '维护中', value: 142 },
]

const capsules = [
  { name: '地铁', value: 4820 },
  { name: '公交', value: 3960 },
  { name: '网约车', value: 2680 },
  { name: '共享单车', value: 1850 },
  { name: '自驾', value: 1240 },
]

const hourly = [
  { name: '00-04', value: 320 },
  { name: '04-08', value: 860 },
  { name: '08-12', value: 1680 },
  { name: '12-16', value: 1320 },
  { name: '16-20', value: 1920 },
  { name: '20-24', value: 760 },
]

const scrollBoardCode = `<dv-scroll-board
  :header="['时间', '位置', '类型', '状态']"
  :data="alerts"
  :row-num="6"
  :row-height="40"
  :wait-time="2200"
  show-index
  @row-click="handleRowClick"
>
  <template #cell="{ row, column }">
    <span v-if="column === 3" :class="['status', statusClass(row[3])]">
      {{ row[3] }}
    </span>
    <template v-else>{{ row[column] }}</template>
  </template>
</dv-scroll-board>`

const rankingCode = `<dv-scroll-ranking-board
  :data="ranking"
  :row-num="6"
  unit=" 人次"
  :sort="true"
  :wait-time="2400"
/>`

const digitalFlopCode = `<dv-digital-flop
  :value="128456"
  :decimals="0"
  prefix="¥"
  suffix=" 元"
  :duration="1200"
  :font-size="42"
/>`

const waterCode = `<dv-water-level-pond
  :value="68"
  shape="circle"
  :colors="['#00c2ff', '#22e3ff', '#0084ff']"
  :wave-count="3"
/>`

const percentCode = `<dv-percent-pond
  :value="86"
  color="#00e4a1"
  :line-width="12"
/>`

const ringCode = `<dv-active-ring-chart
  :data="ringData"
  :active-time="3000"
  :show-legend="true"
/>`

const capsuleCode = `<dv-capsule-chart
  :data="capsules"
  unit=" 人次"
  :colors="['#00e4ff', '#7cf5ff', '#00e4a1', '#ffc857', '#a78bfa']"
/>`

const conicalCode = `<dv-conical-column-chart
  :data="hourly"
  unit=" 人"
  :max="2000"
/>`

const scrollBoardProps = [
  { name: 'header', type: 'string[]', default: '—', description: '表头文案，传入后显示表头行。' },
  { name: 'data', type: 'Array<string | number>[]', default: '[]', description: '按列顺序排列的二维数组。' },
  { name: 'rowNum / rowHeight', type: 'number', default: '5 / 36', description: '可视行数与行高（px）。' },
  { name: 'waitTime', type: 'number', default: '2000', description: '自动滚动间隔（ms）。' },
  { name: 'carousel', type: "'single' | 'page'", default: "'single'", description: '单行滚动或整页滚动。' },
  { name: 'showIndex / columnWidth / align', type: 'boolean / array', default: 'false', description: '序号列、列宽、列对齐方式。' },
  { name: 'row-click', type: '(row, index) => void', default: '—', description: '点击行时触发，index 为原始数据索引。' },
]

const rankingProps = [
  { name: 'data', type: '{ name: string; value: number }[]', default: '[]', description: '排行数据。' },
  { name: 'rowNum / rowHeight', type: 'number', default: '5 / 40', description: '可视行数与行高。' },
  { name: 'unit', type: 'string', default: "''", description: '数值单位，如「人次」。' },
  { name: 'sort', type: 'boolean', default: 'true', description: '是否按数值倒序。' },
  { name: 'colors', type: 'string[]', default: "['#00c2ff', '#7cf5ff']", description: '进度条渐变色。' },
  { name: 'valueFormatter', type: '(item) => string', default: '—', description: '自定义数值文案。' },
]

const digitalFlopProps = [
  { name: 'value', type: 'number', default: '0', description: '目标数值，变化时自动补间动画。' },
  { name: 'decimals', type: 'number', default: '0', description: '小数位数。' },
  { name: 'duration', type: 'number', default: '1200', description: '动画时长（ms），0 表示直接显示。' },
  { name: 'separator / prefix / suffix', type: 'string', default: "',' / '' / ''", description: '千分位分隔符、前后缀。' },
  { name: 'formatter', type: '(value) => string', default: '—', description: '完全自定义文本，优先级最高。' },
]

const waterProps = [
  { name: 'value', type: 'number', default: '0', description: '水位百分比 0 - 100。' },
  { name: 'shape', type: "'circle' | 'rect' | 'roundRect'", default: "'circle'", description: '容器形状。' },
  { name: 'colors', type: 'string[]', default: '3 个蓝色', description: '多层波浪颜色。' },
  { name: 'waveCount / waveHeight', type: 'number', default: '3 / 8', description: '波浪数量与振幅。' },
  { name: 'formatter', type: '(value) => string', default: '百分比', description: '中心文字格式化。' },
]

const percentProps = [
  { name: 'value', type: 'number', default: '0', description: '百分比 0 - 100。' },
  { name: 'color / trackColor', type: 'string', default: '#00c2ff', description: '进度色与轨道色。' },
  { name: 'lineWidth', type: 'number', default: '12', description: '圆环宽度。' },
  { name: 'formatter', type: '(value) => string', default: '百分比', description: '中心文字格式化。' },
]

const ringProps = [
  { name: 'data', type: '{ name: string; value: number }[]', default: '[]', description: '扇区数据。' },
  { name: 'colors', type: 'string[]', default: '内置 6 色', description: '扇区调色板。' },
  { name: 'activeTime', type: 'number', default: '3000', description: '自动轮播间隔，0 关闭。' },
  { name: 'lineWidth', type: 'number', default: '14', description: '圆环宽度。' },
  { name: 'showLegend', type: 'boolean', default: 'true', description: '是否显示图例。' },
]

const capsuleProps = [
  { name: 'data', type: '{ name: string; value: number }[]', default: '[]', description: '条形数据。' },
  { name: 'unit', type: 'string', default: "''", description: '数值单位。' },
  { name: 'colors', type: 'string[]', default: '内置 5 色', description: '胶囊颜色。' },
  { name: 'max', type: 'number', default: '数据最大值', description: '归一化最大值。' },
  { name: 'showValue', type: 'boolean', default: 'true', description: '是否显示右侧数值。' },
]

const conicalProps = [
  { name: 'data', type: '{ name: string; value: number }[]', default: '[]', description: '柱状数据。' },
  { name: 'unit', type: 'string', default: "''", description: '数值单位。' },
  { name: 'colors', type: 'string[]', default: '内置 5 色', description: '柱体颜色。' },
  { name: 'max', type: 'number', default: '数据最大值', description: '柱高归一化最大值。' },
  { name: 'showValue', type: 'boolean', default: 'true', description: '是否显示柱顶数值。' },
]
</script>

<template>
  <div>
    <section class="page-hero">
      <span class="page-hero__eyebrow">DATA COMPONENTS · 8 COMPONENTS</span>
      <h1>数据组件</h1>
      <p>
        面向大屏的滚动表、排行、数字翻牌、水球、百分比环、活跃环形图、胶囊图与锥形柱图。
        全部组件支持 <code>v-model</code> 或响应式 props，数据变化时自动播放过渡动画。
      </p>
    </section>

    <div class="component-block">
      <DemoCard
        title="DvScrollBoard · 自动滚动表格"
        description="支持表头、序号、列宽、对齐、行点击与自定义单元格；数据超出可视行数时无缝循环滚动。"
        :code="scrollBoardCode"
        height="320px"
      >
        <div class="demo-fill demo-fill--scroll">
          <DvScrollBoard
            :header="['时间', '位置', '类型', '状态']"
            :data="alerts"
            :row-num="6"
            :row-height="40"
            :wait-time="2200"
            show-index
          >
            <template #cell="{ row, column }">
              <span v-if="column === 3" class="status" :class="statusClass(String(row[3]))">{{ row[3] }}</span>
              <template v-else>{{ row[column] }}</template>
            </template>
          </DvScrollBoard>
        </div>
      </DemoCard>
      <PropsTable :rows="scrollBoardProps" title="DvScrollBoard API" />
    </div>

    <div class="component-block">
      <DemoCard
        title="DvScrollRankingBoard · 滚动排行"
        description="带名次徽标、进度条和数值的排行榜，按数值自动排序并无缝滚动。"
        :code="rankingCode"
        height="300px"
      >
        <div class="demo-fill demo-fill--ranking">
          <DvScrollRankingBoard :data="ranking" :row-num="6" :row-height="40" unit=" 人次" :wait-time="2400" />
        </div>
      </DemoCard>
      <PropsTable :rows="rankingProps" title="DvScrollRankingBoard API" />
    </div>

    <div class="component-block">
      <DemoCard
        title="DvDigitalFlop · 数字翻牌"
        description="数值变化时以 easeOut 缓动补间，支持千分位、小数位、前后缀与自定义 formatter。"
        :code="digitalFlopCode"
        height="150px"
      >
        <template #actions>
          <button class="mini-btn" type="button" @click="randomizeKpi">随机数值</button>
        </template>
        <div class="flop-stage">
          <DvDigitalFlop :value="kpi" :decimals="0" prefix="¥" suffix=" 元" :font-size="44" :duration="900" color="#7cf5ff" />
        </div>
      </DemoCard>
      <PropsTable :rows="digitalFlopProps" title="DvDigitalFlop API" />
    </div>

    <div class="demo-grid">
      <DemoCard
        title="DvWaterLevelPond · 水球"
        description="圆形 / 矩形 / 圆角矩形水球，多层波浪，水位随 value 平滑过渡。"
        :code="waterCode"
        height="240px"
      >
        <template #actions>
          <input v-model.number="water" type="range" min="0" max="100" class="range" />
        </template>
        <div class="pond-stage">
          <DvWaterLevelPond :value="water" :font-size="24" />
        </div>
      </DemoCard>

      <DemoCard
        title="DvPercentPond · 百分比环"
        description="轻量 SVG 进度环，带 stroke 过渡动画与中心文字。"
        :code="percentCode"
        height="240px"
      >
        <template #actions>
          <input v-model.number="percent" type="range" min="0" max="100" class="range" />
        </template>
        <div class="pond-stage">
          <DvPercentPond :value="percent" color="#00e4a1" :line-width="12" :font-size="24" />
        </div>
      </DemoCard>
    </div>

    <div class="component-block">
      <DemoCard
        title="DvActiveRingChart · 活跃环形图"
        description="多扇区环形图，自动轮播高亮当前扇区，中心显示名称与占比。"
        :code="ringCode"
        height="340px"
      >
        <div class="demo-fill demo-fill--ring">
          <DvActiveRingChart :data="ringData" :active-time="3000" />
        </div>
      </DemoCard>
      <PropsTable :rows="ringProps" title="DvActiveRingChart API" />
    </div>

    <div class="demo-grid">
      <DemoCard
        title="DvCapsuleChart · 胶囊图"
        description="横向胶囊条形图，按最大值归一化，适合交通方式、渠道占比等场景。"
        :code="capsuleCode"
        height="260px"
      >
        <div class="demo-fill demo-fill--capsule">
          <DvCapsuleChart
            :data="capsules"
            unit=" 人次"
            :colors="['#00e4ff', '#7cf5ff', '#00e4a1', '#ffc857', '#a78bfa']"
          />
        </div>
      </DemoCard>

      <DemoCard
        title="DvConicalColumnChart · 锥形柱图"
        description="带透视质感的 CSS 3D 柱图，柱顶显示数值，适合分时段对比。"
        :code="conicalCode"
        height="260px"
      >
        <div class="demo-fill demo-fill--conical">
          <DvConicalColumnChart :data="hourly" unit=" 人" :max="2000" />
        </div>
      </DemoCard>
    </div>

    <PropsTable :rows="capsuleProps" title="DvCapsuleChart API" />
    <PropsTable :rows="conicalProps" title="DvConicalColumnChart API" />
    <PropsTable :rows="waterProps" title="DvWaterLevelPond API" />
    <PropsTable :rows="percentProps" title="DvPercentPond API" />
  </div>
</template>

<style scoped>
.component-block {
  margin-bottom: 16px;
}

.demo-fill {
  width: 100%;
}

.demo-fill--scroll {
  height: 288px;
}

.demo-fill--ranking {
  height: 260px;
}

.demo-fill--ring {
  height: 300px;
}

.demo-fill--capsule {
  height: 200px;
}

.demo-fill--conical {
  height: 200px;
}

.flop-stage {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
}

.pond-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 190px;
}

.range {
  width: 110px;
}

.mini-btn {
  padding: 4px 10px;
  font-size: 11px;
  color: #0b7fbe;
  cursor: pointer;
  background: #eaf8ff;
  border: 1px solid #cceeff;
  border-radius: 5px;
}

.mini-btn:hover {
  background: #d8f2ff;
}

.status {
  display: inline-flex;
  align-items: center;
  padding: 1px 8px;
  font-size: 11px;
  border-radius: 999px;
}

.status.is-warning {
  color: #ffd88a;
  background: rgba(255, 200, 87, 0.12);
  border: 1px solid rgba(255, 200, 87, 0.35);
}

.status.is-success {
  color: #7cf5c8;
  background: rgba(0, 228, 161, 0.1);
  border: 1px solid rgba(0, 228, 161, 0.3);
}

.status.is-danger {
  color: #ff9d9d;
  background: rgba(255, 90, 90, 0.1);
  border: 1px solid rgba(255, 90, 90, 0.32);
}

.page-hero code {
  padding: 1px 5px;
  font-family: 'JetBrains Mono', Consolas, monospace;
  font-size: 12px;
  color: #0b7fbe;
  background: #eaf8ff;
  border-radius: 3px;
}
</style>
