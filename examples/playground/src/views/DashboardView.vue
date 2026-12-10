<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { EChartsOption } from 'echarts'

const now = ref(new Date())
let clockTimer: number | undefined
let dataTimer: number | undefined

const pad = (value: number): string => String(value).padStart(2, '0')

const timeText = computed(
  () => `${pad(now.value.getHours())}:${pad(now.value.getMinutes())}:${pad(now.value.getSeconds())}`,
)
const dateText = computed(() => {
  const weekday = '日一二三四五六'[now.value.getDay()]
  return `${now.value.getFullYear()}-${pad(now.value.getMonth() + 1)}-${pad(now.value.getDate())} 周${weekday}`
})

interface KpiItem {
  label: string
  value: number
  unit: string
  color: string
  decimals?: number
  trend: string
}

const kpis = ref<KpiItem[]>([
  { label: '今日客流', value: 128456, unit: '人次', color: '#00e4ff', trend: '+12.4%' },
  { label: '在线设备', value: 8642, unit: '台', color: '#7cf5ff', trend: '+3.1%' },
  { label: '平均响应', value: 1.28, unit: '分钟', color: '#ffc857', decimals: 2, trend: '-8.6%' },
  { label: '事件办结率', value: 98.6, unit: '%', color: '#00e4a1', decimals: 1, trend: '+1.2%' },
])

const shortKpis = [
  { label: '今日事件', value: 2846, unit: '件', color: '#00e4ff' },
  { label: '处置中', value: 126, unit: '件', color: '#ffc857' },
  { label: '平均处置', value: 12.6, unit: '分钟', color: '#7cf5ff', decimals: 1 },
  { label: '群众满意度', value: 96.4, unit: '%', color: '#00e4a1', decimals: 1 },
]

const traffic = ref([
  { name: '地铁', value: 4820 },
  { name: '公交', value: 3960 },
  { name: '网约车', value: 2680 },
  { name: '共享单车', value: 1850 },
  { name: '自驾', value: 1240 },
])

const ranking = ref([
  { name: '滨江商务区', value: 9860 },
  { name: '中央公园', value: 8420 },
  { name: '高铁新城', value: 7360 },
  { name: '老城步行街', value: 6980 },
  { name: '科技园区', value: 5720 },
  { name: '南湖片区', value: 4360 },
  { name: '西站枢纽', value: 3980 },
])

const alerts = ref([
  ['08:42:16', '滨江路与望江街交叉口', '交通拥堵', '处理中'],
  ['08:39:02', '中央公园东门', '人流密集', '已办结'],
  ['08:35:47', '地铁 2 号线江陵站', '设备离线', '待处置'],
  ['08:31:20', '科技园区 B 座', '消防告警', '处理中'],
  ['08:26:05', '南湖片区 3 号泵站', '水位超限', '已办结'],
  ['08:19:33', '高铁新城北广场', '违规占道', '已办结'],
])

const ringData = ref([
  { name: '在线', value: 6420 },
  { name: '离线', value: 860 },
  { name: '告警', value: 320 },
  { name: '维护中', value: 142 },
])

const hourly = ref([
  { name: '00-04', value: 320 },
  { name: '04-08', value: 860 },
  { name: '08-12', value: 1680 },
  { name: '12-16', value: 1320 },
  { name: '16-20', value: 1920 },
  { name: '20-24', value: 760 },
])

const waterLevel = ref(68)
const percent = ref(86)

const hours = ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00']
const trend = ref([320, 210, 460, 980, 1320, 1180, 1560, 1240])
const alarmTrend = ref([12, 8, 22, 36, 28, 19, 42, 31])

const lineOption = computed<EChartsOption>(() => ({
  backgroundColor: 'transparent',
  color: ['#00e4ff', '#ffc857'],
  tooltip: {
    trigger: 'axis',
    backgroundColor: 'rgba(6, 18, 38, 0.94)',
    borderColor: 'rgba(0, 194, 255, 0.35)',
    textStyle: { color: '#d8f3ff', fontSize: 12 },
  },
  legend: {
    top: 0,
    right: 8,
    itemWidth: 12,
    itemHeight: 8,
    textStyle: { color: 'rgba(216, 243, 255, 0.72)', fontSize: 12 },
  },
  grid: { top: 38, right: 22, bottom: 30, left: 48 },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: hours,
    axisLine: { lineStyle: { color: 'rgba(0, 194, 255, 0.25)' } },
    axisTick: { show: false },
    axisLabel: { color: 'rgba(216, 243, 255, 0.62)', fontSize: 11 },
  },
  yAxis: {
    type: 'value',
    splitLine: { lineStyle: { color: 'rgba(0, 194, 255, 0.08)' } },
    axisLabel: { color: 'rgba(216, 243, 255, 0.5)', fontSize: 11 },
  },
  series: [
    {
      name: '客流量',
      type: 'line',
      smooth: true,
      symbol: 'none',
      data: trend.value,
      lineStyle: { width: 2.5, color: '#00e4ff', shadowColor: 'rgba(0, 228, 255, 0.55)', shadowBlur: 10 },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(0, 228, 255, 0.38)' },
            { offset: 1, color: 'rgba(0, 228, 255, 0)' },
          ],
        },
      },
    },
    {
      name: '告警数',
      type: 'line',
      smooth: true,
      symbol: 'none',
      data: alarmTrend.value,
      lineStyle: { width: 1.6, type: 'dashed', color: '#ffc857' },
    },
  ],
}))

function statusClass(status: string): string {
  if (status === '处理中') return 'is-warning'
  if (status === '已办结') return 'is-success'
  if (status === '待处置') return 'is-danger'
  return ''
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

onMounted(() => {
  clockTimer = window.setInterval(() => {
    now.value = new Date()
  }, 1000)

  dataTimer = window.setInterval(() => {
    kpis.value = kpis.value.map((item, index) => {
      if (index === 2) return { ...item, value: Number((1.1 + Math.random() * 0.4).toFixed(2)) }
      return { ...item, value: Math.round(item.value * (1 + (Math.random() - 0.5) * 0.012)) }
    })
    ringData.value = ringData.value.map((item) => ({
      ...item,
      value: Math.max(50, Math.round(item.value * (1 + (Math.random() - 0.5) * 0.08))),
    }))
    waterLevel.value = Math.round(clamp(waterLevel.value + (Math.random() - 0.5) * 6, 45, 92))
    percent.value = Math.round(clamp(percent.value + (Math.random() - 0.5) * 4, 70, 99))
  }, 5000)
})

onBeforeUnmount(() => {
  window.clearInterval(clockTimer)
  window.clearInterval(dataTimer)
})
</script>

<template>
  <DvFullScreenContainer :width="1920" :height="1080" background-color="#050b18">
    <div class="screen">
      <header class="header">
        <div class="header__meta">
          <span class="badge">SMART CITY</span>
          <span class="meta-text">城市运行 · 实时监测</span>
        </div>

        <div class="header__title">
          <h1>智慧城市运行监测中心</h1>
          <DvDecoration1 class="header__deco" :style="{ width: '560px', height: '22px' }" :color="['#00c2ff', '#7cf5ff']" />
        </div>

        <div class="header__clock">
          <span class="clock__time">{{ timeText }}</span>
          <span class="clock__date">{{ dateText }}</span>
        </div>
      </header>

      <main class="layout">
        <section class="column column--left">
          <DvBorderBox13 class="panel">
            <div class="panel__head">
              <span class="panel__mark" />
              <h2>核心运行指标</h2>
              <span class="panel__en">CORE METRICS</span>
            </div>
            <div class="kpi-grid">
              <div v-for="item in kpis" :key="item.label" class="kpi">
                <span class="kpi__label">{{ item.label }}</span>
                <div class="kpi__value">
                  <DvDigitalFlop
                    :value="item.value"
                    :decimals="item.decimals ?? 0"
                    :font-size="30"
                    :color="item.color"
                    :duration="900"
                  />
                  <span class="kpi__unit">{{ item.unit }}</span>
                </div>
                <span class="kpi__trend" :class="{ 'is-down': item.trend.startsWith('-') }">
                  {{ item.trend }} <em>较昨日</em>
                </span>
              </div>
            </div>
          </DvBorderBox13>

          <DvBorderBox1 class="panel">
            <div class="panel__head">
              <span class="panel__mark" />
              <h2>交通方式分布</h2>
              <span class="panel__en">TRAFFIC MODE</span>
            </div>
            <div class="panel__body panel__body--center">
              <DvCapsuleChart :data="traffic" unit=" 人次" :colors="['#00e4ff', '#7cf5ff', '#00e4a1', '#ffc857', '#a78bfa']" />
            </div>
          </DvBorderBox1>

          <DvBorderBox5 class="panel">
            <div class="panel__head">
              <span class="panel__mark" />
              <h2>重点区域客流排行</h2>
              <span class="panel__en">TOP REGIONS</span>
            </div>
            <div class="panel__body">
              <DvScrollRankingBoard :data="ranking" :row-num="6" :row-height="40" unit=" 人次" :wait-time="2400" />
            </div>
          </DvBorderBox5>
        </section>

        <section class="column column--center">
          <DvBorderBox2 class="panel panel--strip">
            <div class="kpi-strip">
              <div v-for="item in shortKpis" :key="item.label" class="kpi-strip__item">
                <span class="kpi-strip__label">{{ item.label }}</span>
                <div class="kpi-strip__value">
                  <DvDigitalFlop
                    :value="item.value"
                    :decimals="item.decimals ?? 0"
                    :font-size="26"
                    :color="item.color"
                    :duration="1000"
                  />
                  <span class="kpi-strip__unit">{{ item.unit }}</span>
                </div>
              </div>
            </div>
            <DvDecoration2 class="kpi-strip__deco" :style="{ height: '14px' }" :color="['#00c2ff', '#7cf5ff']" />
          </DvBorderBox2>

          <DvBorderBox8 class="panel">
            <div class="panel__head">
              <span class="panel__mark" />
              <h2>城市客流趋势</h2>
              <span class="panel__en">CROWD FLOW TREND</span>
              <span class="panel__extra">单位：人次</span>
            </div>
            <div class="panel__body">
              <DvCharts :option="lineOption" />
            </div>
          </DvBorderBox8>

          <DvBorderBox1 class="panel">
            <div class="panel__head">
              <span class="panel__mark" />
              <h2>分时客流分布</h2>
              <span class="panel__en">HOURLY FLOW</span>
              <span class="panel__extra">峰值 1,920 人次</span>
            </div>
            <div class="panel__body panel__body--hourly">
              <DvConicalColumnChart :data="hourly" unit=" 人" :max="2000" />
            </div>
          </DvBorderBox1>
        </section>

        <section class="column column--right">
          <DvBorderBox13 class="panel">
            <div class="panel__head">
              <span class="panel__mark" />
              <h2>设备在线状态</h2>
              <DvDecoration8 class="panel__deco" :style="{ width: '34px', height: '34px' }" :color="['#00c2ff', '#7cf5ff']" />
            </div>
            <div class="panel__body">
              <DvActiveRingChart :data="ringData" :active-time="2600" />
            </div>
          </DvBorderBox13>

          <DvBorderBox1 class="panel">
            <div class="panel__head">
              <span class="panel__mark" />
              <h2>目标完成度</h2>
              <DvDecoration3 class="panel__deco panel__deco--small" :style="{ width: '28px', height: '28px' }" :color="['#00c2ff', '#7cf5ff']" />
            </div>
            <div class="panel__body pond-row">
              <div class="pond">
                <DvWaterLevelPond :value="waterLevel" :font-size="22" />
                <span class="pond__label">供水管网压力</span>
              </div>
              <div class="pond">
                <DvPercentPond :value="percent" color="#00e4a1" :font-size="22" />
                <span class="pond__label">事件按时办结</span>
              </div>
            </div>
          </DvBorderBox1>

          <DvBorderBox5 class="panel">
            <div class="panel__head">
              <span class="panel__mark" />
              <h2>实时告警</h2>
              <span class="panel__en">LIVE ALERTS</span>
            </div>
            <div class="panel__body">
              <DvScrollBoard
                :header="['时间', '位置', '类型', '状态']"
                :data="alerts"
                :row-num="6"
                :row-height="40"
                :column-width="[78, '', '', 68]"
                :align="['left', 'left', 'center', 'center']"
                :wait-time="2200"
                show-index
              >
                <template #cell="{ row, column }">
                  <span v-if="column === 3" class="status" :class="statusClass(String(row[3]))">{{ row[3] }}</span>
                  <template v-else>{{ row[column] }}</template>
                </template>
              </DvScrollBoard>
            </div>
          </DvBorderBox5>
        </section>
      </main>

      <footer class="footer">
        <DvDecoration5 class="footer__deco" :style="{ height: '16px' }" :columns="60" :rows="2" :color="['#00c2ff', '#7cf5ff']" />
        <span class="footer__text">DATA SCREEN · VUE 3 COMPONENT LIBRARY · @DATA-SCREEN/VUE3</span>
      </footer>
    </div>
  </DvFullScreenContainer>
</template>

<style scoped>
.screen {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 18px 26px 14px;
  overflow: hidden;
  background:
    radial-gradient(1100px 520px at 50% -8%, rgba(0, 110, 255, 0.28), transparent 62%),
    radial-gradient(800px 400px at 100% 100%, rgba(0, 194, 255, 0.1), transparent 60%),
    #050b18;
}

.screen::before {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0, 194, 255, 0.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 194, 255, 0.045) 1px, transparent 1px);
  background-size: 44px 44px;
  content: '';
  mask-image: radial-gradient(ellipse at 50% 40%, #000 30%, transparent 78%);
  pointer-events: none;
}

.screen::after {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 94%, rgba(0, 194, 255, 0.08));
  content: '';
  pointer-events: none;
}

.header,
.layout,
.footer {
  position: relative;
  z-index: 1;
}

.header {
  display: grid;
  flex: none;
  grid-template-columns: 1fr 2fr 1fr;
  align-items: center;
  height: 86px;
}

.header__meta {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  font-size: 11px;
  font-weight: 600;
  color: #6fe8ff;
  letter-spacing: 0.18em;
  border: 1px solid rgba(0, 194, 255, 0.4);
  border-radius: 2px;
  box-shadow: inset 0 0 12px rgba(0, 194, 255, 0.12);
}

.meta-text {
  font-size: 12px;
  color: rgba(216, 243, 255, 0.45);
  letter-spacing: 0.28em;
}

.header__title {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.header__title h1 {
  margin: 0;
  font-size: 40px;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: #eafcff;
  text-shadow:
    0 0 18px rgba(0, 194, 255, 0.55),
    0 0 48px rgba(0, 110, 255, 0.35);
}

.header__deco {
  width: 560px;
  height: 22px;
  margin-top: -2px;
}

.header__clock {
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: flex-end;
}

.clock__time {
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 26px;
  font-weight: 600;
  color: #7cf5ff;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.08em;
  text-shadow: 0 0 14px rgba(0, 228, 255, 0.45);
}

.clock__date {
  font-size: 12px;
  color: rgba(216, 243, 255, 0.5);
  letter-spacing: 0.08em;
}

.layout {
  display: grid;
  flex: 1;
  grid-template-columns: 468px minmax(0, 1fr) 468px;
  gap: 16px;
  min-height: 0;
}

.column {
  display: grid;
  gap: 14px;
  min-height: 0;
}

.column--left {
  grid-template-rows: 262px 296px minmax(0, 1fr);
}

.column--center {
  grid-template-rows: 118px minmax(0, 1fr) 282px;
}

.column--right {
  grid-template-rows: 300px 236px minmax(0, 1fr);
}

.panel {
  position: relative;
  height: 100%;
  min-height: 0;
}

.panel__head {
  display: flex;
  gap: 8px;
  align-items: center;
  height: 26px;
  margin-bottom: 8px;
}

.panel__mark {
  width: 3px;
  height: 14px;
  background: linear-gradient(180deg, #7cf5ff, #0077ff);
  border-radius: 2px;
  box-shadow: 0 0 8px rgba(0, 194, 255, 0.55);
}

.panel__head h2 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: #e6faff;
  letter-spacing: 0.08em;
  white-space: nowrap;
}

.panel__en {
  overflow: hidden;
  font-size: 10px;
  color: rgba(124, 245, 255, 0.38);
  letter-spacing: 0.12em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.panel__extra {
  margin-left: auto;
  font-size: 11px;
  color: rgba(216, 243, 255, 0.45);
  white-space: nowrap;
}

.panel__deco {
  width: 34px;
  height: 34px;
  margin-left: auto;
}

.panel__deco--small {
  width: 28px;
  height: 28px;
}

.panel__body {
  display: flex;
  flex-direction: column;
  height: calc(100% - 34px);
  min-height: 0;
}

.panel__body--center {
  justify-content: center;
  padding: 4px 2px;
}

.panel__body--hourly {
  padding-top: 2px;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  height: calc(100% - 34px);
}

.kpi {
  display: flex;
  flex-direction: column;
  gap: 3px;
  justify-content: center;
  padding: 8px 12px;
  background: linear-gradient(135deg, rgba(8, 28, 56, 0.92), rgba(5, 14, 30, 0.72));
  border: 1px solid rgba(0, 194, 255, 0.18);
  border-radius: 6px;
}

.kpi__label {
  font-size: 12px;
  color: rgba(216, 243, 255, 0.62);
  letter-spacing: 0.06em;
}

.kpi__value {
  display: flex;
  gap: 4px;
  align-items: baseline;
}

.kpi__unit {
  font-size: 11px;
  color: rgba(216, 243, 255, 0.5);
}

.kpi__trend {
  font-size: 10px;
  color: #00e4a1;
}

.kpi__trend.is-down {
  color: #7cf5ff;
}

.kpi__trend em {
  color: rgba(216, 243, 255, 0.35);
  font-style: normal;
}

.panel--strip {
  overflow: visible;
}

.kpi-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  height: 100%;
}

.kpi-strip__item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  align-items: center;
  justify-content: center;
  border-right: 1px solid rgba(0, 194, 255, 0.12);
}

.kpi-strip__item:last-child {
  border-right: none;
}

.kpi-strip__label {
  font-size: 11px;
  color: rgba(216, 243, 255, 0.5);
  letter-spacing: 0.12em;
}

.kpi-strip__value {
  display: flex;
  gap: 4px;
  align-items: baseline;
}

.kpi-strip__unit {
  font-size: 10px;
  color: rgba(216, 243, 255, 0.45);
}

.kpi-strip__deco {
  position: absolute;
  right: 8%;
  bottom: 5px;
  left: 8%;
  height: 14px;
  opacity: 0.35;
}

.pond-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  align-items: stretch;
}

.pond {
  display: flex;
  flex-direction: column;
  gap: 2px;
  align-items: center;
  justify-content: center;
  min-height: 0;
}

.pond > :first-child {
  flex: 1;
  width: 100%;
  min-height: 0;
}

.pond__label {
  font-size: 11px;
  color: rgba(216, 243, 255, 0.55);
  letter-spacing: 0.06em;
}

.status {
  display: inline-flex;
  align-items: center;
  padding: 1px 7px;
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

.footer {
  display: flex;
  flex: none;
  gap: 16px;
  align-items: center;
  height: 22px;
  padding-top: 2px;
  overflow: hidden;
}

.footer__deco {
  flex: 1;
  height: 16px;
}

.footer__text {
  font-size: 9px;
  color: rgba(124, 245, 255, 0.35);
  letter-spacing: 0.16em;
  white-space: nowrap;
}
</style>
