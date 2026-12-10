import type { EChartsOption } from 'echarts'

export const alerts = [
  ['08:42:16', '滨江路与望江街交叉口', '交通拥堵', '处理中'],
  ['08:39:02', '中央公园东门', '人流密集', '已办结'],
  ['08:35:47', '地铁 2 号线江陵站', '设备离线', '待处置'],
  ['08:31:20', '科技园区 B 座', '消防告警', '处理中'],
  ['08:26:05', '南湖片区 3 号泵站', '水位超限', '已办结'],
  ['08:19:33', '高铁新城北广场', '违规占道', '已办结'],
]

export const ranking = [
  { name: '滨江商务区', value: 9860 },
  { name: '中央公园', value: 8420 },
  { name: '高铁新城', value: 7360 },
  { name: '老城步行街', value: 6980 },
  { name: '科技园区', value: 5720 },
  { name: '南湖片区', value: 4360 },
  { name: '西站枢纽', value: 3980 },
]

export const ringData = [
  { name: '在线', value: 6420 },
  { name: '离线', value: 860 },
  { name: '告警', value: 320 },
  { name: '维护中', value: 142 },
]

export const capsules = [
  { name: '地铁', value: 4820 },
  { name: '公交', value: 3960 },
  { name: '网约车', value: 2680 },
  { name: '共享单车', value: 1850 },
  { name: '自驾', value: 1240 },
]

export const hourly = [
  { name: '00-04', value: 320 },
  { name: '04-08', value: 860 },
  { name: '08-12', value: 1680 },
  { name: '12-16', value: 1320 },
  { name: '16-20', value: 1920 },
  { name: '20-24', value: 760 },
]

export const lineOption: EChartsOption = {
  color: ['#00c2ff'],
  tooltip: {
    trigger: 'axis',
    backgroundColor: 'rgba(6, 18, 38, 0.94)',
    borderColor: 'rgba(0, 194, 255, 0.35)',
    textStyle: { color: '#d8f3ff', fontSize: 12 },
  },
  grid: { top: 30, right: 24, bottom: 30, left: 46 },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00'],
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
      type: 'line',
      smooth: true,
      symbol: 'none',
      data: [320, 210, 460, 980, 1320, 1180, 1560, 1240],
      lineStyle: { width: 2.4, color: '#00e4ff' },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(0, 228, 255, 0.35)' },
            { offset: 1, color: 'rgba(0, 228, 255, 0)' },
          ],
        },
      },
    },
  ],
}
