<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import { withAlpha } from '../../shared/color'
import DvCharts from '../charts/Charts.vue'
import type { AreaChartProps } from './types'

defineOptions({ name: 'DvAreaChart' })

const props = withDefaults(defineProps<AreaChartProps>(), {
  xAxis: () => [],
  series: () => [],
  stacked: false,
  smooth: true,
  showLegend: true,
  unit: '',
})

const palette = ['#00e4ff', '#31e6a8', '#ffc857', '#ff7a45', '#a78bfa']

const option = computed<EChartsOption>(() => ({
  color: palette,
  tooltip: {
    trigger: 'axis',
    backgroundColor: 'rgba(6, 18, 38, 0.94)',
    borderColor: 'rgba(0, 194, 255, 0.35)',
    textStyle: { color: '#d8f3ff', fontSize: 12 },
    valueFormatter: (value) => `${value}${props.unit}`,
  },
  legend: props.showLegend
    ? {
        top: 0,
        right: 6,
        itemWidth: 10,
        itemHeight: 8,
        textStyle: { color: 'rgba(216, 243, 255, 0.68)', fontSize: 10 },
      }
    : { show: false },
  grid: { top: 34, right: 18, bottom: 26, left: 46 },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: props.xAxis,
    axisLine: { lineStyle: { color: 'rgba(0, 194, 255, 0.25)' } },
    axisTick: { show: false },
    axisLabel: { color: 'rgba(216, 243, 255, 0.6)', fontSize: 10 },
  },
  yAxis: {
    type: 'value',
    splitLine: { lineStyle: { color: 'rgba(0, 194, 255, 0.08)' } },
    axisLabel: { color: 'rgba(216, 243, 255, 0.5)', fontSize: 10 },
  },
  series: props.series.map((item, index) => {
    const color = item.color ?? palette[index % palette.length]
    return {
      name: item.name,
      type: 'line',
      smooth: props.smooth,
      symbol: 'none',
      stack: props.stacked ? 'total' : undefined,
      lineStyle: { width: 2, color },
      itemStyle: { color },
      areaStyle: {
        opacity: 0.85,
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: withAlpha(color, 0.55) },
            { offset: 1, color: withAlpha(color, 0.04) },
          ],
        },
      },
      data: item.data,
    }
  }),
}))
</script>

<template>
  <div class="dv-area-chart">
    <DvCharts :option="option" />
  </div>
</template>

<style scoped>
.dv-area-chart {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 160px;
  overflow: hidden;
}
</style>
