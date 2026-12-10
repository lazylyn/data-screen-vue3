<script setup lang="ts">
import { computed } from 'vue'
import { formatNumber } from '../../shared/format'
import type { ProgressListProps } from './types'

defineOptions({ name: 'DvProgressList' })

const props = withDefaults(defineProps<ProgressListProps>(), {
  items: () => [],
  max: undefined,
  showPercent: true,
  barHeight: 8,
})

const palette = ['#00e4ff', '#31e6a8', '#ffc857', '#ff7a45', '#a78bfa']

const maxValue = computed(() => {
  if (props.max && props.max > 0) return props.max
  return Math.max(1, ...props.items.map((item) => Math.abs(item.value)))
})

const rows = computed(() =>
  props.items.map((item, index) => {
    const percent = Math.max(0, Math.min(100, (Math.abs(item.value) / maxValue.value) * 100))
    return {
      ...item,
      color: item.color ?? palette[index % palette.length],
      percent,
      width: `${Math.max(percent, 2)}%`,
    }
  }),
)
</script>

<template>
  <div class="dv-progress-list">
    <div v-for="row in rows" :key="row.label" class="dv-progress-list__row">
      <div class="dv-progress-list__head">
        <span class="dv-progress-list__label">{{ row.label }}</span>
        <strong class="dv-progress-list__value">
          {{ formatNumber(row.value, 0) }}{{ row.suffix ?? '' }}
          <em v-if="showPercent">{{ Math.round(row.percent) }}%</em>
        </strong>
      </div>

      <div class="dv-progress-list__track" :style="{ height: `${barHeight}px` }">
        <span
          class="dv-progress-list__fill"
          :style="{ width: row.width, background: row.color, boxShadow: `0 0 10px ${row.color}` }"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.dv-progress-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  overflow: hidden;
  color: #d8f3ff;
}

.dv-progress-list__row {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.dv-progress-list__head {
  display: flex;
  gap: 10px;
  align-items: baseline;
  justify-content: space-between;
}

.dv-progress-list__label {
  overflow: hidden;
  font-size: 11px;
  color: rgba(216, 243, 255, 0.55);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-progress-list__value {
  flex: none;
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 12px;
  color: #eafcff;
  font-variant-numeric: tabular-nums;
}

.dv-progress-list__value em {
  margin-left: 6px;
  font-size: 10px;
  font-style: normal;
  color: rgba(124, 245, 255, 0.65);
}

.dv-progress-list__track {
  width: 100%;
  overflow: hidden;
  background: rgba(0, 194, 255, 0.1);
  border-radius: 999px;
}

.dv-progress-list__fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}
</style>
