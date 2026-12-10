<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import { formatNumber } from '../../shared/format'
import DvCharts from '../charts/Charts.vue'
import type { PieChartDataItem, PieChartProps } from './types'

defineOptions({ name: 'DvPieChart' })

const props = withDefaults(defineProps<PieChartProps>(), {
  data: () => [],
  colors: () => ['#00c2ff', '#31e6a8', '#ffc857', '#ff7a45', '#a78bfa', '#f472b6'],
  unit: '',
  donut: true,
  innerRadius: '58%',
  centerTitle: '总计',
  centerValue: undefined,
  showLegend: true,
  roseType: false,
})

const total = computed(() => props.data.reduce((sum, item) => sum + Math.max(0, item.value), 0))

const centerText = computed(() => {
  if (props.centerValue !== undefined) return String(props.centerValue)
  return formatNumber(total.value, 0)
})

const option = computed<EChartsOption>(() => ({
  color: props.colors,
  tooltip: {
    trigger: 'item',
    backgroundColor: 'rgba(6, 18, 38, 0.94)',
    borderColor: 'rgba(0, 194, 255, 0.35)',
    textStyle: { color: '#d8f3ff', fontSize: 12 },
    valueFormatter: (value) => `${formatNumber(Number(value), 0)}${props.unit}`,
  },
  legend: props.showLegend
    ? {
        right: 4,
        bottom: 0,
        itemWidth: 8,
        itemHeight: 8,
        textStyle: { color: 'rgba(216, 243, 255, 0.7)', fontSize: 10 },
      }
    : { show: false },
  series: [
    {
      type: 'pie',
      radius: props.donut ? [props.innerRadius, '72%'] : '72%',
      center: ['50%', '46%'],
      avoidLabelOverlap: true,
      roseType: props.roseType ? 'radius' : undefined,
      itemStyle: {
        borderColor: '#050b18',
        borderWidth: 2,
        borderRadius: 4,
      },
      label: {
        color: 'rgba(216, 243, 255, 0.75)',
        fontSize: props.data.length > 6 ? 9 : 11,
        formatter: '{b}\n{d}%',
      },
      labelLine: {
        length: 8,
        length2: 10,
        lineStyle: { color: 'rgba(0, 194, 255, 0.35)' },
      },
      data: props.data.map((item: PieChartDataItem, index) => ({
        name: item.name,
        value: item.value,
        itemStyle: item.color ? { color: item.color } : { color: props.colors[index % props.colors.length] },
      })),
    },
  ],
}))
</script>

<template>
  <div class="dv-pie-chart">
    <DvCharts :option="option" class="dv-pie-chart__chart" />
    <div v-if="donut" class="dv-pie-chart__center">
      <span class="dv-pie-chart__value">{{ centerText }}</span>
      <span v-if="unit" class="dv-pie-chart__unit">{{ unit }}</span>
      <span v-if="centerTitle" class="dv-pie-chart__label">{{ centerTitle }}</span>
    </div>
  </div>
</template>

<style scoped>
.dv-pie-chart {
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 160px;
  overflow: hidden;
}

.dv-pie-chart__chart {
  flex: 1;
  width: 100%;
  min-height: 0;
}

.dv-pie-chart__center {
  position: absolute;
  top: 46%;
  left: 50%;
  display: flex;
  flex-direction: column;
  gap: 1px;
  align-items: center;
  pointer-events: none;
  transform: translate(-50%, -50%);
}

.dv-pie-chart__value {
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: #eafcff;
  font-variant-numeric: tabular-nums;
  text-shadow: 0 0 12px rgba(0, 194, 255, 0.4);
}

.dv-pie-chart__unit {
  font-size: 10px;
  color: rgba(216, 243, 255, 0.55);
}

.dv-pie-chart__label {
  font-size: 10px;
  color: rgba(216, 243, 255, 0.5);
  letter-spacing: 0.08em;
}
</style>
