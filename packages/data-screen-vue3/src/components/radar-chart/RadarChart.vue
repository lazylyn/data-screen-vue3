<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import { withAlpha } from '../../shared/color'
import DvCharts from '../charts/Charts.vue'
import type { RadarChartProps } from './types'

defineOptions({ name: 'DvRadarChart' })

const props = withDefaults(defineProps<RadarChartProps>(), {
  indicators: () => [],
  series: () => [],
  colors: () => ['#00e4ff', '#31e6a8', '#ffc857', '#a78bfa'],
  showLegend: true,
  shape: 'polygon',
})

const option = computed<EChartsOption>(() => ({
  color: props.colors,
  tooltip: {
    trigger: 'item',
    backgroundColor: 'rgba(6, 18, 38, 0.94)',
    borderColor: 'rgba(0, 194, 255, 0.35)',
    textStyle: { color: '#d8f3ff', fontSize: 12 },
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
  radar: {
    indicator: props.indicators,
    center: ['50%', '54%'],
    radius: '64%',
    shape: props.shape,
    splitNumber: 4,
    axisName: { color: 'rgba(216, 243, 255, 0.7)', fontSize: 10 },
    axisLine: { lineStyle: { color: 'rgba(0, 194, 255, 0.2)' } },
    splitLine: { lineStyle: { color: 'rgba(0, 194, 255, 0.16)' } },
    splitArea: { show: false },
  },
  series: [
    {
      type: 'radar',
      symbol: 'circle',
      symbolSize: 4,
      lineStyle: { width: 2 },
      data: props.series.map((item, index) => {
        const color = item.color ?? props.colors[index % props.colors.length]
        return {
          name: item.name,
          value: item.data,
          lineStyle: { color },
          itemStyle: { color },
          areaStyle: { color: withAlpha(color, 0.18) },
        }
      }),
    },
  ],
}))
</script>

<template>
  <div class="dv-radar-chart">
    <DvCharts :option="option" />
  </div>
</template>

<style scoped>
.dv-radar-chart {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 160px;
  overflow: hidden;
}
</style>
