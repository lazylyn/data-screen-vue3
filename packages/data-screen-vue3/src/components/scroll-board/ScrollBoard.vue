<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { ScrollBoardAlign, ScrollBoardProps } from './types'

defineOptions({ name: 'DvScrollBoard' })

const props = withDefaults(defineProps<ScrollBoardProps>(), {
  header: undefined,
  data: () => [],
  rowNum: 5,
  headerHeight: 36,
  rowHeight: 36,
  headerBgc: 'rgba(0, 194, 255, 0.12)',
  oddRowBgc: 'rgba(0, 194, 255, 0.05)',
  evenRowBgc: 'transparent',
  showIndex: false,
  indexHeader: '#',
  columnWidth: undefined,
  align: undefined,
  waitTime: 2000,
  carousel: 'single',
  hoverPause: true,
  emptyText: '暂无数据',
})

const emit = defineEmits<{
  (event: 'row-click', row: Array<string | number>, index: number): void
}>()

const offset = ref(0)
const animated = ref(false)
let timer: ReturnType<typeof setInterval> | null = null
let paused = false

const columnCount = computed(() => {
  let count = props.header?.length ?? 0
  for (const row of props.data) count = Math.max(count, row.length)
  return Math.max(count, 1)
})

const gridTemplateColumns = computed(() => {
  const widths = props.columnWidth ?? []
  const columns: string[] = []
  for (let index = 0; index < columnCount.value; index += 1) {
    const width = widths[index]
    columns.push(typeof width === 'number' ? `${width}px` : width || '1fr')
  }
  return `${props.showIndex ? '52px ' : ''}${columns.join(' ')}`
})

const paddedRows = computed<Array<Array<string | number>>>(() =>
  props.data.map((row) => {
    const next = [...row]
    while (next.length < columnCount.value) next.push('')
    return next
  }),
)

const headerCells = computed<Array<string | number>>(() => {
  const cells = [...(props.header ?? [])]
  while (cells.length < columnCount.value) cells.push('')
  return cells
})

const mergedRows = computed<Array<Array<string | number>>>(() => {
  const rows = paddedRows.value
  if (!rows.length) return []
  const visible = Math.max(1, props.rowNum)
  if (rows.length <= visible) return rows
  return [...rows, ...rows.slice(0, visible)]
})

const bodyHeight = computed(() => Math.max(1, props.rowNum) * props.rowHeight)

function alignOf(index: number): ScrollBoardAlign {
  return props.align?.[index] ?? 'center'
}

function rowBackground(index: number): string {
  return index % 2 === 0 ? props.oddRowBgc : props.evenRowBgc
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
  if (paddedRows.value.length <= props.rowNum) return
  timer = setInterval(tick, Math.max(300, props.waitTime))
}

function tick(): void {
  const total = paddedRows.value.length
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

function onRowClick(row: Array<string | number>, index: number): void {
  const total = paddedRows.value.length
  if (!total) return
  emit('row-click', row, index % total)
}

watch(
  () => [props.data, props.rowNum, props.waitTime, props.carousel, props.hoverPause],
  () => {
    offset.value = 0
    animated.value = false
    nextTick(() => {
      requestAnimationFrame(() => {
        animated.value = true
      })
    })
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
  <div class="dv-scroll-board" @mouseenter="onMouseEnter" @mouseleave="onMouseLeave">
    <div
      v-if="header && header.length"
      class="dv-scroll-board__header"
      :style="{ height: `${headerHeight}px`, backgroundColor: headerBgc, gridTemplateColumns }"
    >
      <span v-if="showIndex" class="dv-scroll-board__cell is-index">{{ indexHeader }}</span>
      <span
        v-for="(cell, columnIndex) in headerCells"
        :key="columnIndex"
        class="dv-scroll-board__cell"
        :style="{ textAlign: alignOf(columnIndex) }"
      >
        <slot name="header" :column="columnIndex" :title="cell">{{ cell }}</slot>
      </span>
    </div>

    <div class="dv-scroll-board__body" :style="{ height: `${bodyHeight}px` }">
      <div
        v-if="mergedRows.length"
        class="dv-scroll-board__rows"
        :class="{ 'is-animated': animated }"
        :style="{ transform: `translateY(-${offset * rowHeight}px)` }"
      >
        <div
          v-for="(row, rowIndex) in mergedRows"
          :key="rowIndex"
          class="dv-scroll-board__row"
          :style="{
            gridTemplateColumns,
            height: `${rowHeight}px`,
            backgroundColor: rowBackground(rowIndex),
          }"
          @click="onRowClick(row, rowIndex)"
        >
          <span v-if="showIndex" class="dv-scroll-board__cell is-index">
            {{ (rowIndex % paddedRows.length) + 1 }}
          </span>
          <span
            v-for="(cell, columnIndex) in row"
            :key="columnIndex"
            class="dv-scroll-board__cell"
            :style="{ textAlign: alignOf(columnIndex) }"
          >
            <slot name="cell" :row="row" :column="columnIndex" :index="rowIndex % paddedRows.length">{{ cell }}</slot>
          </span>
        </div>
      </div>

      <div v-else class="dv-scroll-board__empty">{{ emptyText }}</div>
    </div>
  </div>
</template>

<style scoped>
.dv-scroll-board {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  overflow: hidden;
  font-size: 13px;
  color: #cfe8ff;
}

.dv-scroll-board__header {
  display: grid;
  flex: none;
  align-items: center;
  padding: 0 8px;
  font-weight: 600;
  color: #eaf8ff;
  letter-spacing: 0.04em;
  background-clip: padding-box;
}

.dv-scroll-board__body {
  position: relative;
  flex: 1;
  overflow: hidden;
}

.dv-scroll-board__rows {
  will-change: transform;
}

.dv-scroll-board__rows.is-animated {
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.dv-scroll-board__row {
  display: grid;
  align-items: center;
  padding: 0 8px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.dv-scroll-board__row:hover {
  background-color: rgba(0, 194, 255, 0.14) !important;
}

.dv-scroll-board__cell {
  box-sizing: border-box;
  padding: 0 6px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-scroll-board__cell.is-index {
  font-variant-numeric: tabular-nums;
  color: #62d7ff;
}

.dv-scroll-board__empty {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: rgba(207, 232, 255, 0.45);
  letter-spacing: 0.08em;
}
</style>
