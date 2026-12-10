<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { formatNumber } from '../../shared/format'
import type { ActiveRingChartDataItem, ActiveRingChartProps } from './types'

defineOptions({ name: 'DvActiveRingChart' })

const props = withDefaults(defineProps<ActiveRingChartProps>(), {
  data: () => [],
  colors: () => ['#00c2ff', '#00e4a1', '#ffc857', '#ff7a45', '#a78bfa', '#f472b6'],
  lineWidth: 14,
  activeTime: 3000,
  showLegend: true,
  centerTitle: '',
  valueFormatter: undefined,
})

const emit = defineEmits<{
  (event: 'segment-click', item: ActiveRingChartDataItem, index: number): void
}>()

const activeIndex = ref(0)
let timer: ReturnType<typeof setInterval> | null = null
let paused = false

const radius = 78
const circumference = 2 * Math.PI * radius
const gap = 2.5

const total = computed(() => props.data.reduce((sum, item) => sum + Math.max(0, item.value), 0))

const segments = computed(() => {
  let accumulated = 0
  return props.data.map((item, index) => {
    const ratio = total.value > 0 ? Math.max(0, item.value) / total.value : 0
    const startAngle = accumulated * 360 - 90
    accumulated += ratio
    const length = Math.max(ratio * circumference - gap, ratio > 0 ? 1.5 : 0)
    return {
      item,
      index,
      color: item.color ?? props.colors[index % props.colors.length] ?? '#00c2ff',
      percent: ratio * 100,
      startAngle,
      dasharray: `${length} ${Math.max(circumference - length, 0)}`,
    }
  })
})

const activeItem = computed<ActiveRingChartDataItem | null>(() => props.data[activeIndex.value] ?? null)
const activePercent = computed(() => segments.value[activeIndex.value]?.percent ?? 0)
const activeColor = computed(() => segments.value[activeIndex.value]?.color ?? props.colors[0] ?? '#00c2ff')

const centerValue = computed(() => {
  const item = activeItem.value
  if (!item) return '--'
  if (props.valueFormatter) return props.valueFormatter(item, activePercent.value, total.value)
  return `${Math.round(activePercent.value)}%`
})

const centerLabel = computed(() => activeItem.value?.name ?? props.centerTitle)

const legendItems = computed(() =>
  segments.value.map((segment) => ({
    name: segment.item.name,
    value: segment.item.value,
    percent: segment.percent,
    color: segment.color,
  })),
)

function stop(): void {
  if (timer !== null) {
    clearInterval(timer)
    timer = null
  }
}

function start(): void {
  stop()
  if (paused) return
  if (props.activeTime <= 0 || props.data.length <= 1) return
  timer = setInterval(() => {
    activeIndex.value = (activeIndex.value + 1) % props.data.length
  }, Math.max(500, props.activeTime))
}

function select(index: number): void {
  activeIndex.value = index
  emit('segment-click', props.data[index], index)
}

function onMouseEnter(): void {
  paused = true
  stop()
}

function onMouseLeave(): void {
  paused = false
  start()
}

watch(
  () => props.data,
  () => {
    activeIndex.value = 0
    start()
  },
  { deep: true },
)

onMounted(start)
onBeforeUnmount(stop)

defineExpose({ activeIndex, select })
</script>

<template>
  <div class="dv-active-ring-chart" @mouseenter="onMouseEnter" @mouseleave="onMouseLeave">
    <div class="dv-active-ring-chart__chart">
      <svg viewBox="0 0 200 200" fill="none" role="img" :aria-label="`环形图，当前 ${centerLabel} ${centerValue}`">
        <circle cx="100" cy="100" :r="radius" stroke="rgba(0, 194, 255, 0.1)" :stroke-width="lineWidth" />

        <circle
          v-for="segment in segments"
          :key="segment.index"
          cx="100"
          cy="100"
          :r="radius"
          fill="none"
          :stroke="segment.color"
          :stroke-width="segment.index === activeIndex ? lineWidth + 5 : lineWidth"
          :stroke-dasharray="segment.dasharray"
          :transform="`rotate(${segment.startAngle} 100 100)`"
          class="dv-active-ring-chart__segment"
          :class="{ 'is-active': segment.index === activeIndex }"
          :style="{
            opacity: segment.index === activeIndex ? 1 : 0.55,
            filter: segment.index === activeIndex ? `drop-shadow(0 0 6px ${segment.color})` : 'none',
          }"
          @click="select(segment.index)"
        />
      </svg>

      <div class="dv-active-ring-chart__center">
        <span class="dv-active-ring-chart__value" :style="{ color: activeColor }">{{ centerValue }}</span>
        <span class="dv-active-ring-chart__label">{{ centerLabel }}</span>
        <span class="dv-active-ring-chart__total">总计 {{ formatNumber(total, 0) }}</span>
      </div>
    </div>

    <ul v-if="showLegend && legendItems.length" class="dv-active-ring-chart__legend">
      <li
        v-for="(item, index) in legendItems"
        :key="item.name"
        class="dv-active-ring-chart__legend-item"
        :class="{ 'is-active': index === activeIndex }"
        @click="select(index)"
      >
        <span class="dot" :style="{ background: item.color, boxShadow: `0 0 6px ${item.color}` }" />
        <span class="name">{{ item.name }}</span>
        <span class="percent">{{ Math.round(item.percent) }}%</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.dv-active-ring-chart {
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.dv-active-ring-chart__chart {
  position: relative;
  flex: 1;
  width: 100%;
  min-height: 0;
}

.dv-active-ring-chart__chart svg {
  display: block;
  width: 100%;
  height: 100%;
}

.dv-active-ring-chart__segment {
  cursor: pointer;
  transition: opacity 0.3s ease, stroke-width 0.3s ease;
}

.dv-active-ring-chart__center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.dv-active-ring-chart__value {
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 24px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
  text-shadow: 0 0 10px rgba(0, 194, 255, 0.35);
}

.dv-active-ring-chart__label {
  max-width: 70%;
  overflow: hidden;
  font-size: 12px;
  color: #d8f3ff;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-active-ring-chart__total {
  font-size: 11px;
  color: rgba(216, 243, 255, 0.55);
  letter-spacing: 0.04em;
}

.dv-active-ring-chart__legend {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px 12px;
  width: 100%;
  padding: 6px 2px 0;
  margin: 0;
  overflow: hidden;
  list-style: none;
}

.dv-active-ring-chart__legend-item {
  display: flex;
  gap: 6px;
  align-items: center;
  min-width: 0;
  padding: 2px 4px;
  font-size: 11px;
  color: rgba(216, 243, 255, 0.7);
  cursor: pointer;
  border-radius: 3px;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.dv-active-ring-chart__legend-item.is-active,
.dv-active-ring-chart__legend-item:hover {
  color: #ffffff;
  background: rgba(0, 194, 255, 0.12);
}

.dv-active-ring-chart__legend-item .dot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.dv-active-ring-chart__legend-item .name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-active-ring-chart__legend-item .percent {
  margin-left: auto;
  font-variant-numeric: tabular-nums;
  color: rgba(124, 245, 255, 0.85);
}
</style>
