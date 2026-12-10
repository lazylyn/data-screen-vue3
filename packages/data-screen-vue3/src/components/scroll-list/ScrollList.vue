<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { withAlpha } from '../../shared/color'
import type { ScrollListProps } from './types'

defineOptions({ name: 'DvScrollList' })

const props = withDefaults(defineProps<ScrollListProps>(), {
  items: () => [],
  rowNum: 5,
  rowHeight: 56,
  waitTime: 2200,
  hoverPause: true,
})

const emit = defineEmits<{
  (event: 'item-click', item: (typeof props.items)[number], index: number): void
}>()

const offset = ref(0)
const animated = ref(false)
let timer: ReturnType<typeof setInterval> | null = null
let paused = false

const list = computed(() => props.items)
const merged = computed(() => {
  if (!list.value.length) return []
  const visible = Math.max(1, props.rowNum)
  if (list.value.length <= visible) return list.value
  return [...list.value, ...list.value.slice(0, visible)]
})

function stop(): void {
  if (timer !== null) {
    clearInterval(timer)
    timer = null
  }
}

function start(): void {
  stop()
  if (paused) return
  if (list.value.length <= props.rowNum) return
  timer = setInterval(tick, Math.max(400, props.waitTime))
}

function tick(): void {
  const total = list.value.length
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
  offset.value = Math.min(offset.value + 1, total)
}

function onEnter(): void {
  if (!props.hoverPause) return
  paused = true
  stop()
}

function onLeave(): void {
  if (!props.hoverPause) return
  paused = false
  start()
}

function onClick(item: (typeof props.items)[number], index: number): void {
  emit('item-click', item, index % Math.max(1, list.value.length))
}

watch(
  () => [props.items, props.rowNum, props.waitTime],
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
  <div class="dv-scroll-list" @mouseenter="onEnter" @mouseleave="onLeave">
    <div v-if="merged.length" class="dv-scroll-list__body" :style="{ height: `${rowNum * rowHeight}px` }">
      <div
        class="dv-scroll-list__rows"
        :class="{ 'is-animated': animated }"
        :style="{ transform: `translateY(-${offset * rowHeight}px)` }"
      >
        <div
          v-for="(item, index) in merged"
          :key="index"
          class="dv-scroll-list__row"
          :style="{ height: `${rowHeight}px` }"
          @click="onClick(item, index)"
        >
          <span
            class="dv-scroll-list__icon"
            :style="{
              color: item.color ?? '#00c2ff',
              borderColor: withAlpha(item.color ?? '#00c2ff', 0.45),
              background: withAlpha(item.color ?? '#00c2ff', 0.12),
            }"
          >
            <slot name="icon" :item="item">{{ item.icon ?? '◆' }}</slot>
          </span>
          <div class="dv-scroll-list__main">
            <span class="dv-scroll-list__title">{{ item.title }}</span>
            <span v-if="item.desc" class="dv-scroll-list__desc">{{ item.desc }}</span>
          </div>
          <span v-if="item.value !== undefined" class="dv-scroll-list__value">{{ item.value }}</span>
        </div>
      </div>
    </div>
    <div v-else class="dv-scroll-list__empty">暂无数据</div>
  </div>
</template>

<style scoped>
.dv-scroll-list {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  overflow: hidden;
  color: #cfe8ff;
}

.dv-scroll-list__body {
  position: relative;
  overflow: hidden;
}

.dv-scroll-list__rows {
  will-change: transform;
}

.dv-scroll-list__rows.is-animated {
  transition: transform 0.55s cubic-bezier(0.4, 0, 0.2, 1);
}

.dv-scroll-list__row {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 0 6px;
  cursor: pointer;
  border-bottom: 1px solid rgba(0, 194, 255, 0.07);
  transition: background-color 0.2s ease;
}

.dv-scroll-list__row:hover {
  background: rgba(0, 194, 255, 0.08);
}

.dv-scroll-list__icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  font-size: 12px;
  border: 1px solid;
  border-radius: 50%;
}

.dv-scroll-list__main {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.dv-scroll-list__title {
  overflow: hidden;
  font-size: 13px;
  color: #e2f6ff;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-scroll-list__desc {
  overflow: hidden;
  font-size: 10px;
  color: rgba(216, 243, 255, 0.42);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-scroll-list__value {
  flex: none;
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  color: #7cf5ff;
}

.dv-scroll-list__empty {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  font-size: 12px;
  color: rgba(207, 232, 255, 0.4);
}
</style>
