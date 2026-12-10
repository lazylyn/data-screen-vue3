<script setup lang="ts">
import { computed } from 'vue'
import { formatNumber } from '../../shared/format'
import type { DonutStatProps } from './types'

defineOptions({ name: 'DvDonutStat' })

const props = withDefaults(defineProps<DonutStatProps>(), {
  value: 0,
  label: '总数量',
  unit: '',
  segments: () => [],
  size: 140,
})

const palette = ['#00e4ff', '#31e6a8', '#ffc857', '#ff7a45', '#a78bfa']

const total = computed(() => props.segments.reduce((sum, item) => sum + item.value, 0))

const gradient = computed(() => {
  if (!props.segments.length || total.value <= 0) return 'conic-gradient(rgba(0,194,255,.15) 0 100%)'
  let acc = 0
  const parts = props.segments.map((item, index) => {
    const start = acc
    acc += (item.value / total.value) * 100
    return `${item.color ?? palette[index % palette.length]} ${start}% ${acc}%`
  })
  return `conic-gradient(${parts.join(', ')})`
})

const centerValue = computed(() =>
  typeof props.value === 'number' ? formatNumber(props.value, 0) : props.value,
)

const legend = computed(() =>
  props.segments.map((item, index) => ({
    ...item,
    color: item.color ?? palette[index % palette.length],
    percent: total.value ? Math.round((item.value / total.value) * 100) : 0,
  })),
)
</script>

<template>
  <div class="dv-donut-stat">
    <div class="dv-donut-stat__ring" :style="{ width: `${size}px`, height: `${size}px`, background: gradient }">
      <div class="dv-donut-stat__hole">
        <strong>{{ centerValue }}</strong>
        <em v-if="unit">{{ unit }}</em>
        <span>{{ label }}</span>
      </div>
    </div>

    <ul v-if="legend.length" class="dv-donut-stat__legend">
      <li v-for="item in legend" :key="item.label" :title="`${item.label}：${item.value}`">
        <i :style="{ background: item.color, boxShadow: `0 0 6px ${item.color}` }" />
        <span>{{ item.label }}</span>
        <strong :style="{ color: item.color }">{{ item.percent }}%</strong>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.dv-donut-stat {
  display: flex;
  gap: 26px;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  max-width: 520px;
  height: 100%;
  margin: 0 auto;
  color: #d8f3ff;
}

.dv-donut-stat__ring {
  position: relative;
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  box-shadow:
    0 0 28px -6px rgba(0, 228, 255, 0.55),
    inset 0 0 12px rgba(0, 0, 0, 0.35);
}

.dv-donut-stat__hole {
  display: flex;
  flex-direction: column;
  gap: 1px;
  align-items: center;
  justify-content: center;
  width: calc(100% - 30px);
  height: calc(100% - 30px);
  background: #061020;
  border-radius: 50%;
  box-shadow: inset 0 0 18px rgba(0, 0, 0, 0.65);
}

.dv-donut-stat__hole strong {
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 28px;
  font-weight: 700;
  color: #ffffff;
  font-variant-numeric: tabular-nums;
  text-shadow: 0 0 14px rgba(0, 228, 255, 0.55);
}

.dv-donut-stat__hole em {
  font-size: 9px;
  font-style: normal;
  color: rgba(216, 243, 255, 0.5);
}

.dv-donut-stat__hole span {
  font-size: 10px;
  color: rgba(216, 243, 255, 0.55);
}

.dv-donut-stat__legend {
  display: flex;
  flex: 0 1 220px;
  flex-direction: column;
  gap: 2px;
  padding: 0;
  margin: 0;
  list-style: none;
}

.dv-donut-stat__legend li {
  display: grid;
  grid-template-columns: 10px minmax(0, 1fr) auto;
  gap: 8px;
  align-items: center;
  padding: 5px 2px;
  font-size: 12px;
  border-bottom: 1px dashed rgba(0, 194, 255, 0.1);
}

.dv-donut-stat__legend li:last-child {
  border-bottom: none;
}

.dv-donut-stat__legend i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
}

.dv-donut-stat__legend span {
  overflow: hidden;
  color: rgba(216, 243, 255, 0.62);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-donut-stat__legend strong {
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
</style>
