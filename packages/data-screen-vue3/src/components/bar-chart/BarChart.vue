<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import { withAlpha } from '../../shared/color'
import DvCharts from '../charts/Charts.vue'
import type { BarChartProps } from './types'

defineOptions({ name: 'DvBarChart' })

const props = withDefaults(defineProps<BarChartProps>(), {
  data: () => [],
  colors: () => ['#00e4ff', '#0077ff'],
  unit: '',
  horizontal: false,
  showValue: true,
  max: undefined,
})

function barColor(color: string): Record<string, unknown> {
  return {
    type: 'linear',
    x: 0,
    y: 0,
    x2: props.horizontal ? 1 : 0,
    y2: props.horizontal ? 0 : 1,
    colorStops: [
      { offset: 0, color },
      { offset: 1, color: withAlpha(color, 0.25) },
    ],
  }
}

const categoryAxis = computed(() => ({
  type: 'category' as const,
  data: props.data.map((item) => item.name),
  axisLine: { lineStyle: { color: 'rgba(0, 194, 255, 0.25)' } },
  axisTick: { show: false },
  axisLabel: { color: 'rgba(216, 243, 255, 0.62)', fontSize: 10, interval: 0 },
}))

const valueAxis = computed(() => ({
  type: 'value' as const,
  max: props.max,
  splitLine: { lineStyle: { color: 'rgba(0, 194, 255, 0.08)' } },
  axisLabel: { color: 'rgba(216, 243, 255, 0.5)', fontSize: 10 },
}))

const option = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' },
    backgroundColor: 'rgba(6, 18, 38, 0.94)',
    borderColor: 'rgba(0, 194, 255, 0.35)',
    textStyle: { color: '#d8f3ff', fontSize: 12 },
    valueFormatter: (value) => `${value}${props.unit}`,
  },
  grid: {
    top: 20,
    right: props.horizontal ? 46 : 16,
    bottom: 26,
    left: props.horizontal ? 74 : 42,
    containLabel: false,
  },
  xAxis: props.horizontal ? valueAxis.value : categoryAxis.value,
  yAxis: props.horizontal ? { ...categoryAxis.value, inverse: true } : valueAxis.value,
  series: [
    {
      type: 'bar',
      barWidth: props.horizontal ? 12 : '46%',
      itemStyle: {
        borderRadius: props.horizontal ? [0, 6, 6, 0] : [4, 4, 0, 0],
      },
      label: {
        show: props.showValue,
        position: props.horizontal ? 'right' : 'top',
        color: 'rgba(216, 243, 255, 0.8)',
        fontSize: 10,
        formatter: `{c}${props.unit}`,
      },
      data: props.data.map((item, index) => ({
        value: item.value,
        itemStyle: {
          color: barColor(item.color ?? props.colors[index % props.colors.length] ?? '#00e4ff'),
        },
      })),
    },
  ],
}))
</script>

<template>
  <div class="dv-bar-chart">
    <DvCharts :option="option" />
  </div>
</template>

<style scoped>
.dv-bar-chart {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 160px;
  overflow: hidden;
}
</style>
