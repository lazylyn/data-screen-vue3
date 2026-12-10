<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import { withAlpha } from '../../shared/color'
import DvCharts from '../charts/Charts.vue'
import type { LineChartProps } from './types'

defineOptions({ name: 'DvLineChart' })

const props = withDefaults(defineProps<LineChartProps>(), {
  xAxis: () => [],
  series: () => [],
  colors: () => ['#00e4ff', '#31e6a8', '#ffc857', '#a78bfa'],
  smooth: true,
  showLegend: true,
  showArea: true,
  unit: '',
})

const option = computed<EChartsOption>(() => ({
  color: props.colors,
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
  grid: { top: 34, right: 16, bottom: 26, left: 42 },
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
    const color = item.color ?? props.colors[index % props.colors.length]
    const area = item.area ?? props.showArea
    return {
      name: item.name,
      type: 'line',
      smooth: props.smooth,
      symbol: 'none',
      data: item.data,
      lineStyle: { width: 2.2, color },
      itemStyle: { color },
      areaStyle: area
        ? {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: withAlpha(color, 0.35) },
                { offset: 1, color: withAlpha(color, 0) },
              ],
            },
          }
        : undefined,
    }
  }),
}))
</script>

<template>
  <div class="dv-line-chart">
    <DvCharts :option="option" />
  </div>
</template>

<style scoped>
.dv-line-chart {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 160px;
  overflow: hidden;
}
</style>
