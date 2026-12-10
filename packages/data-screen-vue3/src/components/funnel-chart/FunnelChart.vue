<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import DvCharts from '../charts/Charts.vue'
import type { FunnelChartProps } from './types'

defineOptions({ name: 'DvFunnelChart' })

const props = withDefaults(defineProps<FunnelChartProps>(), {
  data: () => [],
  colors: () => ['#00e4ff', '#31e6a8', '#ffc857', '#ff7a45', '#a78bfa'],
  unit: '',
  showLabel: true,
  gap: 2,
})

const option = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'item',
    backgroundColor: 'rgba(6, 18, 38, 0.94)',
    borderColor: 'rgba(0, 194, 255, 0.35)',
    textStyle: { color: '#d8f3ff', fontSize: 12 },
    valueFormatter: (value) => `${value}${props.unit}`,
  },
  series: [
    {
      type: 'funnel',
      top: 12,
      bottom: 12,
      left: '8%',
      right: '8%',
      minSize: '18%',
      maxSize: '100%',
      sort: 'descending',
      gap: props.gap,
      label: {
        show: props.showLabel,
        position: 'inside',
        color: '#eafcff',
        fontSize: 11,
        formatter: `{b}  {c}${props.unit}`,
      },
      labelLine: { show: false },
      itemStyle: {
        borderColor: '#050b18',
        borderWidth: 1,
      },
      data: props.data.map((item, index) => ({
        name: item.name,
        value: item.value,
        itemStyle: {
          color: item.color ?? props.colors[index % props.colors.length],
          opacity: 1 - index * 0.08,
        },
      })),
    },
  ],
}))
</script>

<template>
  <div class="dv-funnel-chart">
    <DvCharts :option="option" />
  </div>
</template>

<style scoped>
.dv-funnel-chart {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 160px;
  overflow: hidden;
}
</style>
