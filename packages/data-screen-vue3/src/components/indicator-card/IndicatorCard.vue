<script setup lang="ts">
import { computed } from 'vue'
import { formatNumber } from '../../shared/format'
import { withAlpha } from '../../shared/color'
import type { IndicatorCardProps } from './types'

defineOptions({ name: 'DvIndicatorCard' })

const props = withDefaults(defineProps<IndicatorCardProps>(), {
  title: '指标名称',
  value: 126.8,
  decimals: 1,
  unit: '',
  trend: '',
  secondary: () => [],
  variant: 'icon-left',
  color: '#00c2ff',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-indicator-color': props.color,
  '--dv-indicator-soft': withAlpha(props.color, 0.16),
  '--dv-indicator-line': withAlpha(props.color, 0.45),
  '--dv-indicator-glow': withAlpha(props.color, 0.35),
}))

const displayValue = computed(() =>
  typeof props.value === 'number' ? formatNumber(props.value, props.decimals) : props.value,
)

const metrics = computed(() => props.secondary.slice(0, 3))
</script>

<template>
  <div class="dv-indicator" :class="`is-${variant}`" :style="rootStyle">
    <span v-if="variant === 'bracket'" class="dv-indicator__corner is-tl" aria-hidden="true" />
    <span v-if="variant === 'bracket'" class="dv-indicator__corner is-br" aria-hidden="true" />

    <div class="dv-indicator__icon">
      <slot name="icon">
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 3 27 9.5v13L16 29 5 22.5v-13L16 3Z" :stroke="color" stroke-width="1.6" />
          <circle cx="16" cy="16" r="4.5" :fill="color" opacity="0.7" />
        </svg>
      </slot>
    </div>

    <div class="dv-indicator__main">
      <span class="dv-indicator__title">{{ title }}</span>

      <div class="dv-indicator__value">
        <strong>{{ displayValue }}</strong>
        <em v-if="unit">{{ unit }}</em>
      </div>

      <span v-if="trend" class="dv-indicator__trend">{{ trend }}</span>

      <div v-if="metrics.length" class="dv-indicator__secondary">
        <span v-for="metric in metrics" :key="metric.label" class="dv-indicator__metric">
          <b>{{ metric.value }}</b>
          <i>{{ metric.label }}</i>
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dv-indicator {
  position: relative;
  display: flex;
  gap: 12px;
  align-items: center;
  box-sizing: border-box;
  min-width: 0;
  min-height: 96px;
  padding: 14px 16px;
  overflow: hidden;
  color: #d8f3ff;
  background:
    linear-gradient(135deg, var(--dv-indicator-soft), transparent 58%),
    rgba(4, 14, 28, 0.72);
  border: 1px solid var(--dv-indicator-line);
  border-radius: 6px;
  box-shadow:
    inset 0 0 22px var(--dv-indicator-soft),
    0 0 14px -8px var(--dv-indicator-glow);
}

.dv-indicator::after {
  position: absolute;
  top: 0;
  right: 18%;
  left: 18%;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--dv-indicator-color), transparent);
  content: '';
  opacity: 0.7;
  pointer-events: none;
}

.dv-indicator__icon {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  padding: 8px;
  color: var(--dv-indicator-color);
  background: radial-gradient(circle at 35% 30%, var(--dv-indicator-soft), transparent 65%);
  border: 1px solid var(--dv-indicator-line);
  border-radius: 50%;
  box-shadow:
    0 0 14px var(--dv-indicator-glow),
    inset 0 0 12px var(--dv-indicator-soft);
}

.dv-indicator__icon :deep(svg) {
  width: 100%;
  height: 100%;
}

.dv-indicator__main {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.dv-indicator__title {
  overflow: hidden;
  font-size: 12px;
  color: rgba(216, 243, 255, 0.6);
  letter-spacing: 0.06em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-indicator__value {
  display: flex;
  gap: 4px;
  align-items: baseline;
  min-width: 0;
}

.dv-indicator__value strong {
  overflow: hidden;
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 28px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
  color: #ffffff;
  text-overflow: ellipsis;
  text-shadow: 0 0 14px var(--dv-indicator-glow);
  white-space: nowrap;
}

.dv-indicator__value em {
  font-size: 11px;
  font-style: normal;
  color: rgba(216, 243, 255, 0.55);
}

.dv-indicator__trend {
  font-size: 11px;
  color: #31e6a8;
}

.dv-indicator__secondary {
  display: flex;
  gap: 14px;
  margin-top: 2px;
}

.dv-indicator__metric {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.dv-indicator__metric b {
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 15px;
  font-variant-numeric: tabular-nums;
  color: var(--dv-indicator-color);
}

.dv-indicator__metric i {
  font-size: 10px;
  font-style: normal;
  color: rgba(216, 243, 255, 0.45);
  white-space: nowrap;
}

/* 图标在上 */
.dv-indicator.is-icon-top {
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
}

.dv-indicator.is-icon-top .dv-indicator__icon {
  width: 42px;
  height: 42px;
}

/* 玻璃 */
.dv-indicator.is-glass {
  background: rgba(8, 26, 48, 0.55);
  backdrop-filter: blur(10px);
  border-color: rgba(124, 245, 255, 0.3);
}

.dv-indicator.is-glass .dv-indicator__icon {
  background: rgba(0, 194, 255, 0.12);
  border-radius: 12px;
}

/* 描边 */
.dv-indicator.is-outline {
  background: transparent;
  box-shadow: none;
}

.dv-indicator.is-outline::after {
  opacity: 0.4;
}

/* 渐变 */
.dv-indicator.is-gradient {
  background: linear-gradient(120deg, var(--dv-indicator-soft), rgba(0, 70, 140, 0.4));
  border-color: var(--dv-indicator-line);
  box-shadow: inset 0 0 28px var(--dv-indicator-soft);
}

.dv-indicator.is-gradient .dv-indicator__icon {
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.18);
}

/* 双 / 三指标 */
.dv-indicator.is-dual,
.dv-indicator.is-triple {
  align-items: flex-start;
}

.dv-indicator.is-dual .dv-indicator__secondary,
.dv-indicator.is-triple .dv-indicator__secondary {
  width: 100%;
  padding-top: 6px;
  margin-top: 4px;
  border-top: 1px dashed rgba(0, 194, 255, 0.15);
}

.dv-indicator.is-triple .dv-indicator__secondary {
  justify-content: space-between;
}

/* 圆环 */
.dv-indicator.is-ring {
  border-radius: 50px;
}

.dv-indicator.is-ring .dv-indicator__icon {
  width: 62px;
  height: 62px;
  border-width: 2px;
  box-shadow:
    0 0 0 4px var(--dv-indicator-soft),
    0 0 18px var(--dv-indicator-glow);
}

/* 角括号 */
.dv-indicator.is-bracket {
  border-color: transparent;
  background: radial-gradient(circle at 0 0, var(--dv-indicator-soft), transparent 55%);
  box-shadow: none;
}

.dv-indicator__corner {
  position: absolute;
  width: 16px;
  height: 16px;
  border-style: solid;
  border-color: var(--dv-indicator-color);
  pointer-events: none;
}

.dv-indicator__corner.is-tl {
  top: 0;
  left: 0;
  border-width: 2px 0 0 2px;
}

.dv-indicator__corner.is-br {
  right: 0;
  bottom: 0;
  border-width: 0 2px 2px 0;
}
</style>
