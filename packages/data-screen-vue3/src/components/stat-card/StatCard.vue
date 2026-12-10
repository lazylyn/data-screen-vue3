<script setup lang="ts">
import { computed } from 'vue'
import { formatNumber } from '../../shared/format'
import { withAlpha } from '../../shared/color'
import type { StatCardProps } from './types'

defineOptions({ name: 'DvStatCard' })

const props = withDefaults(defineProps<StatCardProps>(), {
  title: '指标名称',
  value: 0,
  decimals: 0,
  unit: '',
  trend: '',
  trendType: 'up',
  color: '#00c2ff',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-stat-color': props.color,
  '--dv-stat-soft': withAlpha(props.color, 0.14),
  '--dv-stat-line': withAlpha(props.color, 0.4),
  '--dv-stat-glow': withAlpha(props.color, 0.35),
}))

const displayValue = computed(() =>
  typeof props.value === 'number' ? formatNumber(props.value, props.decimals) : props.value,
)

const trendArrow = computed(() => {
  if (props.trendType === 'down') return '↓'
  if (props.trendType === 'flat') return '→'
  return '↑'
})

const corners = ['tl', 'tr', 'bl', 'br'] as const
</script>

<template>
  <div class="dv-stat-card" :style="rootStyle">
    <span v-for="corner in corners" :key="corner" class="dv-stat-card__corner" :class="`is-${corner}`" aria-hidden="true" />

    <div class="dv-stat-card__head">
      <span v-if="$slots.icon" class="dv-stat-card__icon"><slot name="icon" /></span>
      <span class="dv-stat-card__title">{{ title }}</span>
      <slot name="extra" />
    </div>

    <div class="dv-stat-card__value">
      <strong>{{ displayValue }}</strong>
      <em v-if="unit">{{ unit }}</em>
    </div>

    <div v-if="trend" class="dv-stat-card__trend" :class="`is-${trendType}`">
      <span>{{ trendArrow }}</span>
      {{ trend }}
    </div>

    <slot />
  </div>
</template>

<style scoped>
.dv-stat-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  box-sizing: border-box;
  min-height: 92px;
  padding: 14px 16px;
  overflow: hidden;
  background:
    linear-gradient(135deg, var(--dv-stat-soft), transparent 55%),
    rgba(4, 14, 28, 0.72);
  border: 1px solid var(--dv-stat-line);
  border-radius: 4px;
  box-shadow:
    inset 0 0 22px var(--dv-stat-soft),
    0 0 14px -8px var(--dv-stat-glow);
}

.dv-stat-card::after {
  position: absolute;
  top: 0;
  right: 12%;
  left: 12%;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--dv-stat-color), transparent);
  content: '';
  opacity: 0.75;
  pointer-events: none;
}

.dv-stat-card__corner {
  position: absolute;
  width: 12px;
  height: 12px;
  border-style: solid;
  border-color: var(--dv-stat-color);
  opacity: 0.85;
  pointer-events: none;
}

.dv-stat-card__corner.is-tl {
  top: -1px;
  left: -1px;
  border-width: 2px 0 0 2px;
}

.dv-stat-card__corner.is-tr {
  top: -1px;
  right: -1px;
  border-width: 2px 2px 0 0;
}

.dv-stat-card__corner.is-bl {
  bottom: -1px;
  left: -1px;
  border-width: 0 0 2px 2px;
}

.dv-stat-card__corner.is-br {
  right: -1px;
  bottom: -1px;
  border-width: 0 2px 2px 0;
}

.dv-stat-card__head {
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
}

.dv-stat-card__title {
  overflow: hidden;
  font-size: 12px;
  color: rgba(216, 243, 255, 0.62);
  letter-spacing: 0.08em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-stat-card__icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  color: var(--dv-stat-color);
}

.dv-stat-card__icon :deep(svg) {
  width: 100%;
  height: 100%;
}

.dv-stat-card__value {
  display: flex;
  gap: 4px;
  align-items: baseline;
  min-width: 0;
}

.dv-stat-card__value strong {
  overflow: hidden;
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 28px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #ffffff;
  text-overflow: ellipsis;
  text-shadow: 0 0 14px var(--dv-stat-glow);
  white-space: nowrap;
}

.dv-stat-card__value em {
  font-size: 11px;
  font-style: normal;
  color: rgba(216, 243, 255, 0.5);
}

.dv-stat-card__trend {
  display: inline-flex;
  gap: 3px;
  align-items: center;
  font-size: 11px;
  color: #31e6a8;
}

.dv-stat-card__trend.is-down {
  color: #ff7a72;
}

.dv-stat-card__trend.is-flat {
  color: rgba(216, 243, 255, 0.5);
}
</style>
