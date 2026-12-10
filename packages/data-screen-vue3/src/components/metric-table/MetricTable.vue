<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { MetricTableProps } from './types'

defineOptions({ name: 'DvMetricTable' })

const props = withDefaults(defineProps<MetricTableProps>(), {
  title: '',
  rows: () => [],
  columns: 2,
  color: '#00c2ff',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-table-color': props.color,
  '--dv-table-soft': withAlpha(props.color, 0.12),
  '--dv-table-line': withAlpha(props.color, 0.32),
  '--dv-table-columns': `repeat(${Math.max(1, props.columns)}, minmax(0, 1fr))`,
}))
</script>

<template>
  <div class="dv-metric-table" :style="rootStyle">
    <div v-if="title" class="dv-metric-table__title">{{ title }}</div>

    <div class="dv-metric-table__grid">
      <div v-for="row in rows" :key="row.label" class="dv-metric-table__row">
        <span class="dv-metric-table__label">{{ row.label }}</span>
        <strong class="dv-metric-table__value">{{ row.value }}</strong>
        <span v-if="row.level" class="dv-metric-table__level" :class="`is-${row.levelType ?? 'high'}`">
          {{ row.level }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dv-metric-table {
  box-sizing: border-box;
  width: 100%;
  padding: 10px 12px;
  background:
    linear-gradient(180deg, var(--dv-table-soft), transparent 40%),
    rgba(4, 12, 24, 0.7);
  border: 1px solid var(--dv-table-line);
  border-radius: 4px;
}

.dv-metric-table__title {
  padding: 0 0 8px;
  margin-bottom: 8px;
  font-size: 13px;
  font-weight: 600;
  color: #eafcff;
  letter-spacing: 0.08em;
  border-bottom: 1px solid var(--dv-table-line);
}

.dv-metric-table__grid {
  display: grid;
  grid-template-columns: var(--dv-table-columns);
  gap: 6px 16px;
}

.dv-metric-table__row {
  display: flex;
  gap: 8px;
  align-items: center;
  min-width: 0;
  padding: 3px 0;
}

.dv-metric-table__label {
  overflow: hidden;
  font-size: 11px;
  color: rgba(216, 243, 255, 0.55);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-metric-table__value {
  margin-left: auto;
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 13px;
  font-weight: 600;
  color: #eafcff;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.dv-metric-table__level {
  flex: none;
  min-width: 32px;
  padding: 0 6px;
  font-size: 10px;
  line-height: 18px;
  color: #31e6a8;
  text-align: center;
  background: rgba(49, 230, 168, 0.12);
  border: 1px solid rgba(49, 230, 168, 0.35);
  border-radius: 3px;
}

.dv-metric-table__level.is-medium {
  color: #ffc857;
  background: rgba(255, 200, 87, 0.12);
  border-color: rgba(255, 200, 87, 0.35);
}

.dv-metric-table__level.is-low {
  color: #ff7a72;
  background: rgba(255, 122, 114, 0.12);
  border-color: rgba(255, 122, 114, 0.35);
}
</style>
