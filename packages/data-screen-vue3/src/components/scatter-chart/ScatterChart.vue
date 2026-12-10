<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import DvCharts from '../charts/Charts.vue'
import type { ScatterChartProps } from './types'

defineOptions({ name: 'DvScatterChart' })

const props = withDefaults(defineProps<ScatterChartProps>(), {
  series: () => [],
  xName: '',
  yName: '',
  unit: '',
  showLegend: true,
  symbolSize: 10,
})

const palette = ['#00e4ff', '#31e6a8', '#ffc857', '#ff7a45', '#a78bfa']

const option = computed(() => ({
  color: palette,
  tooltip: {
    trigger: 'item',
    backgroundColor: 'rgba(6, 18, 38, 0.94)',
    borderColor: 'rgba(0, 194, 255, 0.35)',
    textStyle: { color: '#d8f3ff', fontSize: 12 },
    formatter: (params: any) => {
      const data = params.data ?? {}
      const value = data.value ?? []
      return `${data.name ?? params.seriesName ?? ''}<br/>${props.xName}: ${value[0] ?? ''}${props.unit}<br/>${props.yName}: ${value[1] ?? ''}${props.unit}`
    },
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
  grid: { top: 34, right: 20, bottom: 30, left: 48 },
  xAxis: {
    type: 'value',
    name: props.xName,
    nameTextStyle: { color: 'rgba(216, 243, 255, 0.45)', fontSize: 10 },
    scale: true,
    splitLine: { lineStyle: { color: 'rgba(0, 194, 255, 0.08)' } },
    axisLabel: { color: 'rgba(216, 243, 255, 0.5)', fontSize: 10 },
  },
  yAxis: {
    type: 'value',
    name: props.yName,
    nameTextStyle: { color: 'rgba(216, 243, 255, 0.45)', fontSize: 10 },
    scale: true,
    splitLine: { lineStyle: { color: 'rgba(0, 194, 255, 0.08)' } },
    axisLabel: { color: 'rgba(216, 243, 255, 0.5)', fontSize: 10 },
  },
  series: props.series.map((item, index) => {
    const color = item.color ?? palette[index % palette.length]
    return {
      name: item.name,
      type: 'scatter',
      symbolSize: (value: number[], params: { data?: { size?: number } }) =>
        params.data?.size ?? props.symbolSize,
      itemStyle: {
        color,
        opacity: 0.8,
        shadowBlur: 12,
        shadowColor: color,
      },
      emphasis: { scale: 1.2 },
      data: item.data,
    }
  }),
}) as EChartsOption)
</script>

<template>
  <div class="dv-scatter-chart">
    <DvCharts :option="option" />
  </div>
</template>

<style scoped>
.dv-scatter-chart {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 160px;
  overflow: hidden;
}
</style>
