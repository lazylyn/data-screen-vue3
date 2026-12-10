<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { formatNumber } from '../../shared/format'
import type { RankingItem, ScrollRankingBoardProps } from './types'

defineOptions({ name: 'DvScrollRankingBoard' })

const props = withDefaults(defineProps<ScrollRankingBoardProps>(), {
  data: () => [],
  rowNum: 5,
  rowHeight: 40,
  waitTime: 2000,
  carousel: 'single',
  unit: '',
  sort: true,
  colors: () => ['#00c2ff', '#7cf5ff'],
  valueFormatter: undefined,
  hoverPause: true,
  emptyText: '暂无数据',
})

const emit = defineEmits<{
  (event: 'row-click', item: RankingItem, index: number): void
}>()

const offset = ref(0)
const animated = ref(false)
let timer: ReturnType<typeof setInterval> | null = null
let paused = false

const sortedData = computed<RankingItem[]>(() => {
  const list = [...props.data]
  if (props.sort) list.sort((a, b) => b.value - a.value)
  return list
})

const maxValue = computed(() => Math.max(1, ...sortedData.value.map((item) => Math.abs(item.value))))

const mergedRows = computed<RankingItem[]>(() => {
  const list = sortedData.value
  if (!list.length) return []
  const visible = Math.max(1, props.rowNum)
  if (list.length <= visible) return list
  return [...list, ...list.slice(0, visible)]
})

const bodyHeight = computed(() => Math.max(1, props.rowNum) * props.rowHeight)

const barGradient = computed(() => `linear-gradient(90deg, ${props.colors[0] ?? '#00c2ff'}, ${props.colors[1] ?? props.colors[0] ?? '#7cf5ff'})`)

function widthOf(value: number): string {
  const percent = (Math.abs(value) / maxValue.value) * 100
  return `${Math.max(percent, 4)}%`
}

function valueOf(item: RankingItem): string {
  return props.valueFormatter ? props.valueFormatter(item) : `${formatNumber(item.value, 0)}${props.unit}`
}

function stop(): void {
  if (timer !== null) {
    clearInterval(timer)
    timer = null
  }
}

function start(): void {
  stop()
  if (paused) return
  if (sortedData.value.length <= props.rowNum) return
  timer = setInterval(tick, Math.max(300, props.waitTime))
}

function tick(): void {
  const total = sortedData.value.length
  if (total <= props.rowNum) return
  if (offset.value >= total) {
    offset.value = 0
    animated.value = false
    nextTick(() => {
      requestAnimationFrame(() => {
        animated.value = true
      })
    })
    return
  }
  const step = props.carousel === 'page' ? Math.max(1, props.rowNum) : 1
  offset.value = Math.min(offset.value + step, total)
}

function onMouseEnter(): void {
  if (!props.hoverPause) return
  paused = true
  stop()
}

function onMouseLeave(): void {
  if (!props.hoverPause) return
  paused = false
  start()
}

function onRowClick(item: RankingItem, index: number): void {
  const total = sortedData.value.length
  if (!total) return
  emit('row-click', item, index % total)
}

function rankClass(rowIndex: number): string {
  const total = sortedData.value.length
  if (!total) return ''
  const rank = (rowIndex % total) + 1
  return rank <= 3 ? `is-top-${rank}` : ''
}

watch(
  () => [props.data, props.rowNum, props.waitTime, props.carousel, props.sort],
  () => {
    offset.value = 0
    start()
  },
  { deep: true },
)

onMounted(() => {
  requestAnimationFrame(() => {
    animated.value = true
  })
  start()
})

onBeforeUnmount(stop)

defineExpose({ start, stop, tick })
</script>

<template>
  <div class="dv-ranking-board" @mouseenter="onMouseEnter" @mouseleave="onMouseLeave">
    <div class="dv-ranking-board__body" :style="{ height: `${bodyHeight}px` }">
      <div
        v-if="mergedRows.length"
        class="dv-ranking-board__rows"
        :class="{ 'is-animated': animated }"
        :style="{ transform: `translateY(-${offset * rowHeight}px)` }"
      >
        <div
          v-for="(item, rowIndex) in mergedRows"
          :key="rowIndex"
          class="dv-ranking-board__row"
          :style="{ height: `${rowHeight}px` }"
          @click="onRowClick(item, rowIndex)"
        >
          <span class="dv-ranking-board__rank" :class="rankClass(rowIndex)">
            {{ rowIndex % sortedData.length + 1 }}
          </span>
          <span class="dv-ranking-board__name">{{ item.name }}</span>
          <span class="dv-ranking-board__track">
            <span class="dv-ranking-board__bar" :style="{ width: widthOf(item.value), background: barGradient }" />
          </span>
          <span class="dv-ranking-board__value">{{ valueOf(item) }}</span>
        </div>
      </div>

      <div v-else class="dv-ranking-board__empty">{{ emptyText }}</div>
    </div>
  </div>
</template>

<style scoped>
.dv-ranking-board {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  overflow: hidden;
  color: #cfe8ff;
}

.dv-ranking-board__body {
  position: relative;
  overflow: hidden;
}

.dv-ranking-board__rows {
  will-change: transform;
}

.dv-ranking-board__rows.is-animated {
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.dv-ranking-board__row {
  display: grid;
  grid-template-columns: 34px minmax(64px, 1fr) minmax(70px, 1.5fr) auto;
  gap: 10px;
  align-items: center;
  padding: 0 6px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.dv-ranking-board__row:hover {
  background: rgba(0, 194, 255, 0.1);
}

.dv-ranking-board__rank {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: rgba(207, 232, 255, 0.65);
  border: 1px solid rgba(0, 194, 255, 0.25);
  border-radius: 4px;
}

.dv-ranking-board__rank.is-top-1 {
  color: #ffe7a3;
  border-color: rgba(255, 210, 92, 0.7);
  box-shadow: 0 0 8px rgba(255, 210, 92, 0.35);
}

.dv-ranking-board__rank.is-top-2 {
  color: #d7f0ff;
  border-color: rgba(160, 220, 255, 0.6);
}

.dv-ranking-board__rank.is-top-3 {
  color: #ffc9a3;
  border-color: rgba(255, 160, 100, 0.55);
}

.dv-ranking-board__name {
  overflow: hidden;
  font-size: 13px;
  color: #d9f2ff;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-ranking-board__track {
  position: relative;
  display: block;
  height: 8px;
  overflow: hidden;
  background: rgba(0, 194, 255, 0.1);
  border-radius: 999px;
}

.dv-ranking-board__bar {
  display: block;
  height: 100%;
  border-radius: inherit;
  box-shadow: 0 0 10px rgba(0, 194, 255, 0.45);
  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.dv-ranking-board__value {
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  color: #7cf5ff;
  text-align: right;
  white-space: nowrap;
}

.dv-ranking-board__empty {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: rgba(207, 232, 255, 0.45);
}
</style>
