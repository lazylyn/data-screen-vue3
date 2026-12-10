<script setup lang="ts">
import { computed } from 'vue'
import { formatNumber } from '../../shared/format'
import { withAlpha } from '../../shared/color'
import type { MetricRowProps } from './types'

defineOptions({ name: 'DvMetricRow' })

const props = withDefaults(defineProps<MetricRowProps>(), {
  label: '指标名称',
  value: 0,
  unit: '',
  trend: '',
  trendType: 'up',
  variant: 'card',
  color: '#00c2ff',
  image: '',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-row-color': props.color,
  '--dv-row-soft': withAlpha(props.color, 0.14),
  '--dv-row-line': withAlpha(props.color, 0.4),
  '--dv-row-glow': withAlpha(props.color, 0.35),
}))

const display = computed(() =>
  typeof props.value === 'number' ? formatNumber(props.value, 0) : props.value,
)

const arrow = computed(() => {
  if (props.trendType === 'down') return '↓'
  if (props.trendType === 'flat') return '→'
  return '↑'
})
</script>

<template>
  <div class="dv-metric-row" :class="[`is-${variant}`, `is-${trendType}`]" :style="rootStyle">
    <span class="dv-metric-row__icon">
      <img v-if="image" :src="image" :alt="label" />
      <slot v-else name="icon">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3 20 6v6c0 4.4-3.4 7.7-8 9-4.6-1.3-8-4.6-8-9V6l8-3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
          <path d="m8.5 12 2.3 2.3 4.7-4.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </slot>
    </span>

    <span class="dv-metric-row__body">
      <span class="dv-metric-row__label">{{ label }}</span>
      <span class="dv-metric-row__value">
        <strong>{{ display }}</strong>
        <em v-if="unit">{{ unit }}</em>
      </span>
    </span>

    <span v-if="trend" class="dv-metric-row__trend">{{ arrow }} {{ trend }}</span>
  </div>
</template>

<style scoped>
.dv-metric-row {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  box-sizing: border-box;
  min-width: 0;
  padding: 8px 12px;
  color: #d8f3ff;
  background: transparent;
  border: 1px solid transparent;
}

.dv-metric-row.is-card {
  background:
    linear-gradient(135deg, var(--dv-row-soft), transparent 60%),
    rgba(4, 14, 28, 0.75);
  border-color: var(--dv-row-line);
  border-radius: 4px;
  box-shadow: inset 0 0 16px var(--dv-row-soft);
}

.dv-metric-row.is-compact {
  gap: 8px;
  padding: 4px 6px;
}

.dv-metric-row__icon {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  overflow: hidden;
  color: var(--dv-row-color);
  background: var(--dv-row-soft);
  border: 1px solid var(--dv-row-line);
  border-radius: 50%;
}

.dv-metric-row__icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.dv-metric-row__icon :deep(svg) {
  width: 18px;
  height: 18px;
}

.dv-metric-row__body {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.dv-metric-row__label {
  overflow: hidden;
  font-size: 11px;
  color: rgba(216, 243, 255, 0.5);
  letter-spacing: 0.06em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-metric-row__value {
  display: flex;
  gap: 2px;
  align-items: baseline;
}

.dv-metric-row__value strong {
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
  font-variant-numeric: tabular-nums;
  text-shadow: 0 0 10px var(--dv-row-glow);
}

.dv-metric-row__value em {
  font-size: 9px;
  font-style: normal;
  color: rgba(216, 243, 255, 0.5);
}

.dv-metric-row__trend {
  margin-left: auto;
  font-size: 10px;
  color: #31e6a8;
  white-space: nowrap;
}

.dv-metric-row.is-down .dv-metric-row__trend {
  color: #ff7a72;
}

.dv-metric-row.is-flat .dv-metric-row__trend {
  color: rgba(216, 243, 255, 0.5);
}

.dv-metric-row.is-compact .dv-metric-row__value strong {
  font-size: 15px;
}
</style>
