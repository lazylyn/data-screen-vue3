<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import DvCharts from '../charts/Charts.vue'
import type { StackedBarChartProps } from './types'

defineOptions({ name: 'DvStackedBarChart' })

const props = withDefaults(defineProps<StackedBarChartProps>(), {
  xAxis: () => [],
  series: () => [],
  stacked: true,
  horizontal: false,
  unit: '',
  showLegend: true,
  stackName: 'total',
})

const option = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' },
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
  xAxis: props.horizontal
    ? {
        type: 'value',
        splitLine: { lineStyle: { color: 'rgba(0, 194, 255, 0.08)' } },
        axisLabel: { color: 'rgba(216, 243, 255, 0.5)', fontSize: 10 },
      }
    : {
        type: 'category',
        data: props.xAxis,
        axisLine: { lineStyle: { color: 'rgba(0, 194, 255, 0.25)' } },
        axisTick: { show: false },
        axisLabel: { color: 'rgba(216, 243, 255, 0.6)', fontSize: 10 },
      },
  yAxis: props.horizontal
    ? {
        type: 'category',
        data: props.xAxis,
        inverse: true,
        axisLine: { lineStyle: { color: 'rgba(0, 194, 255, 0.25)' } },
        axisTick: { show: false },
        axisLabel: { color: 'rgba(216, 243, 255, 0.6)', fontSize: 10 },
      }
    : {
        type: 'value',
        splitLine: { lineStyle: { color: 'rgba(0, 194, 255, 0.08)' } },
        axisLabel: { color: 'rgba(216, 243, 255, 0.5)', fontSize: 10 },
      },
  series: props.series.map((item) => ({
    name: item.name,
    type: 'bar',
    stack: props.stacked ? props.stackName : undefined,
    barWidth: props.horizontal ? 14 : '38%',
    itemStyle: {
      color: item.color,
      borderRadius: props.horizontal ? [0, 4, 4, 0] : [3, 3, 0, 0],
    },
    emphasis: { focus: 'series' },
    data: item.data,
  })),
}))
</script>

<template>
  <div class="dv-stacked-bar-chart">
    <DvCharts :option="option" />
  </div>
</template>

<style scoped>
.dv-stacked-bar-chart {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 160px;
  overflow: hidden;
}
</style>
