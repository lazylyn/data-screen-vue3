<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import DvCharts from '../charts/Charts.vue'
import type { GaugeChartProps } from './types'

defineOptions({ name: 'DvGaugeChart' })

const props = withDefaults(defineProps<GaugeChartProps>(), {
  value: 0,
  min: 0,
  max: 100,
  unit: '%',
  title: '',
  color: '#00e4ff',
  lineWidth: 12,
  showValue: true,
})

const option = computed<EChartsOption>(() => ({
  series: [
    {
      type: 'gauge',
      startAngle: 220,
      endAngle: -40,
      min: props.min,
      max: props.max,
      radius: '88%',
      center: ['50%', '56%'],
      pointer: { show: false },
      axisTick: { show: false },
      splitLine: { show: false },
      axisLabel: { show: false },
      anchor: { show: false },
      progress: {
        show: true,
        width: props.lineWidth,
        roundCap: true,
        itemStyle: { color: props.color },
      },
      axisLine: {
        lineStyle: {
          width: props.lineWidth,
          color: [[1, 'rgba(0, 194, 255, 0.12)']],
        },
      },
      title: {
        show: Boolean(props.title),
        offsetCenter: [0, '34%'],
        color: 'rgba(216, 243, 255, 0.6)',
        fontSize: 11,
      },
      detail: {
        show: props.showValue,
        offsetCenter: [0, '0%'],
        valueAnimation: true,
        fontSize: 24,
        fontWeight: 700,
        color: '#eafcff',
        formatter: `{value}${props.unit}`,
      },
      data: [{ value: props.value, name: props.title }],
    },
  ],
}))
</script>

<template>
  <div class="dv-gauge-chart">
    <DvCharts :option="option" />
  </div>
</template>

<style scoped>
.dv-gauge-chart {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 140px;
  overflow: hidden;
}

.dv-gauge-chart :deep(.dv-charts) {
  width: 100%;
  height: 100%;
}
</style>
