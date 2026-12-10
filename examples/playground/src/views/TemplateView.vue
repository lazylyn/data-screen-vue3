<script setup lang="ts">
import type { EChartsOption } from 'echarts'

const kpis = [
  { title: '今日客流', value: 128456, unit: '人次', trend: '+12.4%', trendType: 'up' as const, color: '#00e4ff' },
  { title: '在线设备', value: 8642, unit: '台', trend: '+3.1%', trendType: 'up' as const, color: '#7cf5ff' },
  { title: '平均响应', value: 1.28, decimals: 2, unit: '分钟', trend: '-8.6%', trendType: 'down' as const, color: '#ffc857' },
  { title: '事件办结率', value: '98.6%', unit: '', trend: '+1.2%', trendType: 'up' as const, color: '#31e6a8' },
]

const ranking = [
  { name: '滨江商务区', value: 9860 },
  { name: '中央公园', value: 8420 },
  { name: '高铁新城', value: 7360 },
  { name: '老城步行街', value: 6980 },
  { name: '科技园区', value: 5720 },
  { name: '南湖片区', value: 4360 },
  { name: '西站枢纽', value: 3980 },
  { name: '东湖新城', value: 3520 },
  { name: '北岸新区', value: 3180 },
]

const alerts = [
  ['08:42:16', '滨江路与望江街交叉口', '交通拥堵', '处理中'],
  ['08:39:02', '中央公园东门', '人流密集', '已办结'],
  ['08:35:47', '地铁 2 号线江陵站', '设备离线', '待处置'],
  ['08:31:20', '科技园区 B 座', '消防告警', '处理中'],
  ['08:26:05', '南湖片区 3 号泵站', '水位超限', '已办结'],
  ['08:19:33', '高铁新城北广场', '违规占道', '已办结'],
  ['08:12:45', '滨江公园南门', '违规停车', '处理中'],
  ['08:06:18', '老城步行街中段', '人流密集', '已办结'],
]

const deviceStatus = [
  { label: '在线设备', value: 92, suffix: '%', color: '#00e4ff' },
  { label: '离线设备', value: 6, suffix: '%', color: '#8fa2b8' },
  { label: '告警设备', value: 2, suffix: '%', color: '#ffc857' },
]

const eventTypes = [
  { label: '交通拥堵', value: 32, suffix: '%', color: '#00e4ff' },
  { label: '设备离线', value: 26, suffix: '%', color: '#31e6a8' },
  { label: '消防告警', value: 18, suffix: '%', color: '#ffc857' },
  { label: '人流密集', value: 14, suffix: '%', color: '#a78bfa' },
  { label: '其他事件', value: 10, suffix: '%', color: '#8fa2b8' },
]

const lineOption: EChartsOption = {
  color: ['#00e4ff', '#31e6a8', '#ffc857'],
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
    textStyle: { color: 'rgba(216, 243, 255, 0.7)', fontSize: 11 },
  },
  grid: { top: 36, right: 20, bottom: 28, left: 46 },
  xAxis: {
    type: 'category',
    boundaryGap: true,
    data: ['00:00', '02:00', '04:00', '06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'],
    axisLine: { lineStyle: { color: 'rgba(0, 194, 255, 0.25)' } },
    axisTick: { show: false },
    axisLabel: { color: 'rgba(216, 243, 255, 0.6)', fontSize: 10 },
  },
  yAxis: [
    {
      type: 'value',
      name: '客流',
      nameTextStyle: { color: 'rgba(216, 243, 255, 0.35)', fontSize: 10 },
      splitLine: { lineStyle: { color: 'rgba(0, 194, 255, 0.08)' } },
      axisLabel: { color: 'rgba(216, 243, 255, 0.5)', fontSize: 10 },
    },
    {
      type: 'value',
      name: '告警',
      nameTextStyle: { color: 'rgba(216, 243, 255, 0.35)', fontSize: 10 },
      max: 60,
      splitLine: { show: false },
      axisLabel: { color: 'rgba(255, 200, 87, 0.55)', fontSize: 10 },
    },
  ],
  series: [
    {
      name: '客流量',
      type: 'line',
      smooth: true,
      symbol: 'none',
      data: [320, 260, 210, 340, 620, 980, 1320, 1460, 1380, 1560, 1420, 1240],
      lineStyle: { width: 2.4, color: '#00e4ff' },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(0, 228, 255, 0.32)' },
            { offset: 1, color: 'rgba(0, 228, 255, 0)' },
          ],
        },
      },
    },
    {
      name: '车流量',
      type: 'line',
      smooth: true,
      symbol: 'none',
      data: [180, 150, 120, 220, 460, 720, 980, 1120, 1060, 1180, 1080, 940],
      lineStyle: { width: 1.6, color: '#31e6a8' },
    },
    {
      name: '告警数',
      type: 'bar',
      yAxisIndex: 1,
      barWidth: 8,
      itemStyle: { color: 'rgba(255, 200, 87, 0.55)', borderRadius: [3, 3, 0, 0] },
      data: [6, 4, 3, 8, 16, 22, 30, 36, 32, 28, 42, 31],
    },
  ],
}

const metrics = [
  { label: '设备在线', value: 92, color: '#00e4ff' },
  { label: '事件办结', value: 86, color: '#31e6a8' },
  { label: '响应及时', value: 78, color: '#ffc857' },
  { label: '群众满意', value: 96, color: '#a78bfa' },
]

const chartHours = ['00:00', '02:00', '04:00', '06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00']

const chartSeries = [
  { name: '客流量', data: [320, 260, 210, 340, 620, 980, 1320, 1460, 1380, 1560, 1420, 1240], color: '#00e4ff' },
  { name: '车流量', data: [180, 150, 120, 220, 460, 720, 980, 1120, 1060, 1180, 1080, 940], color: '#31e6a8' },
]
</script>

<template>
  <DvFullScreenContainer :width="1920" :height="1080" background-color="#050b18">
    <DvScreenLayout title="智慧城市运行监测中心" subtitle="CITY OPERATION MONITORING CENTER">
      <template #left>
        <DvFrame variant="corner" title="核心指标" class="panel panel--kpi">
          <div class="kpi-grid">
            <DvStatCard
              v-for="item in kpis"
              :key="item.title"
              :title="item.title"
              :value="item.value"
              :unit="item.unit"
              :trend="item.trend"
              :trend-type="item.trendType"
              :color="item.color"
              :decimals="item.decimals ?? 0"
            />
          </div>
        </DvFrame>

        <DvFrame variant="grid" title="区域客流排行" class="panel panel--ranking">
          <DvScrollRankingBoard :data="ranking" :row-num="8" :row-height="34" unit=" 人次" :wait-time="2600" />
        </DvFrame>

        <DvFrame variant="line" title="设备运行状态" class="panel panel--status">
          <DvProgressList :items="deviceStatus" :max="100" :bar-height="6" :show-percent="false" />
        </DvFrame>
      </template>

      <DvFrame variant="bracket" title="城市客流趋势" class="panel panel--fill">
        <DvLineChart :x-axis="chartHours" :series="chartSeries" unit=" 人次" />
      </DvFrame>

      <DvFrame variant="notch" title="中心运行指标" class="panel panel--rotate">
        <DvCenterRotate title="今日客流总量" :value="128456" unit="人次" :metrics="metrics" :speed="22" />
      </DvFrame>

      <template #right>
        <DvFrame variant="asym" title="实时告警" class="panel panel--alerts">
          <DvScrollBoard
            :header="['时间', '位置', '类型', '状态']"
            :data="alerts"
            :row-num="8"
            :row-height="34"
            :wait-time="2400"
            show-index
          />
        </DvFrame>

        <DvFrame variant="segment" title="事件类型分布" class="panel panel--events">
          <DvProgressList :items="eventTypes" :max="40" :bar-height="6" :show-percent="false" />
        </DvFrame>

        <DvFrame variant="tab" title="目标完成度" class="panel panel--ponds">
          <div class="ponds">
            <div class="pond">
              <DvWaterLevelPond :value="68" :font-size="22" />
              <span>供水管网</span>
            </div>
            <div class="pond">
              <DvPercentPond :value="86" color="#31e6a8" :font-size="22" />
              <span>事件办结</span>
            </div>
          </div>
        </DvFrame>
      </template>

      <template #footer>
        <DvDecoration5 :columns="70" :rows="1" :color="['#00c2ff', '#7cf5ff']" class="footer-deco" />
        <span class="footer-text">DATA SCREEN UI · 1920 × 1080</span>
      </template>
    </DvScreenLayout>
  </DvFullScreenContainer>
</template>

<style scoped>
.panel {
  min-width: 0;
}

.panel--kpi {
  flex: none;
  height: 280px;
}

.panel--fill {
  flex: 1;
  min-height: 0;
}

.panel--ranking {
  flex: none;
  height: 350px;
  margin-top: 12px;
}

.panel--status {
  flex: none;
  height: 210px;
  margin-top: 12px;
}

.panel--alerts {
  flex: none;
  height: 350px;
}

.panel--events {
  flex: none;
  height: 220px;
  margin-top: 12px;
}

.panel--rotate {
  flex: none;
  height: 330px;
  margin-top: 16px;
}

.panel--rotate :deep(.dv-center-rotate) {
  min-height: 0;
}

.panel--ponds {
  flex: none;
  height: 280px;
  margin-top: 12px;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.ponds {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  height: 100%;
}

.pond {
  display: flex;
  flex-direction: column;
  gap: 2px;
  align-items: center;
  min-height: 0;
}

.pond > :first-child {
  flex: 1;
  width: 100%;
  min-height: 0;
}

.pond span {
  font-size: 11px;
  color: rgba(216, 243, 255, 0.55);
}

.footer-deco {
  width: 320px;
  height: 16px;
}

.footer-text {
  margin-left: 14px;
  font-size: 9px;
  color: rgba(124, 245, 255, 0.35);
  letter-spacing: 0.18em;
  white-space: nowrap;
}
</style>
