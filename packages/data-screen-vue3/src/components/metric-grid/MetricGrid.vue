<script setup lang="ts">
import { computed } from 'vue'
import { formatNumber } from '../../shared/format'
import { withAlpha } from '../../shared/color'
import type { MetricGridProps } from './types'

defineOptions({ name: 'DvMetricGrid' })

const props = withDefaults(defineProps<MetricGridProps>(), {
  items: () => [],
  columns: 4,
  variant: 'square',
  color: '#00c2ff',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-grid-color': props.color,
  '--dv-grid-soft': withAlpha(props.color, 0.14),
  '--dv-grid-line': withAlpha(props.color, 0.4),
  gridTemplateColumns: `repeat(${Math.max(1, props.columns)}, minmax(0, 1fr))`,
}))

const cards = computed(() =>
  props.items.map((item) => ({
    ...item,
    display: typeof item.value === 'number' ? formatNumber(item.value, 0) : item.value,
    accent: item.color ?? props.color,
  })),
)
</script>

<template>
  <div class="dv-metric-grid" :class="`is-${variant}`" :style="rootStyle">
    <div
      v-for="item in cards"
      :key="item.label"
      class="dv-metric-grid__card"
      :style="{ '--dv-item-color': item.accent, '--dv-item-soft': withAlpha(item.accent, 0.14) }"
    >
      <span v-if="item.icon" class="dv-metric-grid__icon">{{ item.icon }}</span>

      <div class="dv-metric-grid__body">
        <div class="dv-metric-grid__value">
          <strong>{{ item.display }}</strong>
          <em v-if="item.unit">{{ item.unit }}</em>
        </div>
        <span class="dv-metric-grid__label">{{ item.label }}</span>
        <span v-if="item.trend" class="dv-metric-grid__trend">{{ item.trend }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dv-metric-grid {
  display: grid;
  gap: 10px;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  overflow: hidden;
  color: #d8f3ff;
}

.dv-metric-grid__card {
  position: relative;
  display: flex;
  gap: 10px;
  box-sizing: border-box;
  padding: 12px;
  overflow: hidden;
  background:
    linear-gradient(150deg, var(--dv-item-soft), transparent 62%),
    rgba(4, 14, 28, 0.8);
  border: 1px solid var(--dv-grid-line);
  border-radius: 5px;
}

.dv-metric-grid__icon {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  font-size: 16px;
  background: var(--dv-item-soft);
  border: 1px solid var(--dv-grid-line);
  border-radius: 6px;
}

.dv-metric-grid__body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.dv-metric-grid__value {
  display: flex;
  gap: 2px;
  align-items: baseline;
}

.dv-metric-grid__value strong {
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 20px;
  font-weight: 700;
  color: #ffffff;
  font-variant-numeric: tabular-nums;
  text-shadow: 0 0 12px var(--dv-item-soft);
}

.dv-metric-grid__value em {
  font-size: 9px;
  font-style: normal;
  color: rgba(216, 243, 255, 0.5);
}

.dv-metric-grid__label {
  overflow: hidden;
  font-size: 11px;
  color: rgba(216, 243, 255, 0.55);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-metric-grid__trend {
  font-size: 9px;
  color: #31e6a8;
}

/* 大数字方块 */
.dv-metric-grid.is-square .dv-metric-grid__card {
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
  justify-content: center;
  aspect-ratio: auto;
}

.dv-metric-grid.is-square .dv-metric-grid__icon {
  width: 34px;
  height: 34px;
  font-size: 18px;
}

.dv-metric-grid.is-square .dv-metric-grid__value strong {
  font-size: 26px;
}

.dv-metric-grid.is-square .dv-metric-grid__label {
  font-size: 12px;
}

/* 紧凑 */
.dv-metric-grid.is-compact .dv-metric-grid__card {
  flex-direction: row;
  align-items: center;
  padding: 8px 10px;
}

.dv-metric-grid.is-compact .dv-metric-grid__value strong {
  font-size: 17px;
}

/* 圆形图标 */
.dv-metric-grid.is-round .dv-metric-grid__card {
  flex-direction: row;
  align-items: center;
  padding: 9px 12px;
}

.dv-metric-grid.is-round .dv-metric-grid__icon {
  border-radius: 50%;
}
</style>
