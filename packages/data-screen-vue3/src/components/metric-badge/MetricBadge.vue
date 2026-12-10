<script setup lang="ts">
import { computed } from 'vue'
import { formatNumber } from '../../shared/format'
import { withAlpha } from '../../shared/color'
import type { MetricBadgeProps } from './types'

defineOptions({ name: 'DvMetricBadge' })

const props = withDefaults(defineProps<MetricBadgeProps>(), {
  value: 0,
  unit: '',
  label: '',
  shape: 'circle',
  color: '#00c2ff',
  size: 108,
  trend: '',
  trendType: 'up',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-metric-size': `${Math.max(72, props.size)}px`,
  '--dv-metric-color': props.color,
  '--dv-metric-soft': withAlpha(props.color, 0.14),
  '--dv-metric-line': withAlpha(props.color, 0.45),
  '--dv-metric-glow': withAlpha(props.color, 0.35),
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
  <div class="dv-metric-badge" :class="`is-${shape}`" :style="rootStyle">
    <div class="dv-metric-badge__frame">
      <span class="dv-metric-badge__icon">
        <slot name="icon">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 3 20 6v6c0 4.4-3.4 7.7-8 9-4.6-1.3-8-4.6-8-9V6l8-3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
            <path d="m8.5 12 2.3 2.3 4.7-4.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </slot>
      </span>

      <span class="dv-metric-badge__value">
        <strong>{{ display }}</strong>
        <em v-if="unit">{{ unit }}</em>
      </span>

      <span v-if="trend" class="dv-metric-badge__trend" :class="`is-${trendType}`">
        {{ arrow }} {{ trend }}
      </span>
    </div>

    <span v-if="label" class="dv-metric-badge__label">{{ label }}</span>
  </div>
</template>

<style scoped>
.dv-metric-badge {
  display: inline-flex;
  flex-direction: column;
  gap: 6px;
  align-items: center;
  color: #d8f3ff;
}

.dv-metric-badge__frame {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: var(--dv-metric-size);
  height: calc(var(--dv-metric-size) * 0.92);
  padding: 10px;
  background:
    radial-gradient(circle at 50% 20%, var(--dv-metric-soft), transparent 60%),
    rgba(4, 14, 28, 0.9);
  border: 1px solid var(--dv-metric-line);
  box-shadow:
    0 0 16px -6px var(--dv-metric-glow),
    inset 0 0 16px var(--dv-metric-soft);
}

.dv-metric-badge.is-circle .dv-metric-badge__frame {
  border-radius: 50%;
}

.dv-metric-badge.is-hex .dv-metric-badge__frame {
  padding: 14px 10px;
  border: none;
  border-radius: 0;
  clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%);
  background:
    radial-gradient(circle at 50% 20%, var(--dv-metric-soft), transparent 62%),
    rgba(4, 14, 28, 0.96);
  box-shadow: none;
  filter: drop-shadow(0 0 10px var(--dv-metric-glow));
}

.dv-metric-badge__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  color: var(--dv-metric-color);
}

.dv-metric-badge__icon :deep(svg) {
  width: 100%;
  height: 100%;
}

.dv-metric-badge__value {
  display: flex;
  gap: 2px;
  align-items: baseline;
  line-height: 1.1;
}

.dv-metric-badge__value strong {
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 20px;
  font-weight: 700;
  color: #ffffff;
  font-variant-numeric: tabular-nums;
  text-shadow: 0 0 10px var(--dv-metric-glow);
}

.dv-metric-badge__value em {
  font-size: 9px;
  font-style: normal;
  color: rgba(216, 243, 255, 0.55);
}

.dv-metric-badge__trend {
  font-size: 9px;
  color: #31e6a8;
}

.dv-metric-badge__trend.is-down {
  color: #ff7a72;
}

.dv-metric-badge__trend.is-flat {
  color: rgba(216, 243, 255, 0.5);
}

.dv-metric-badge__label {
  font-size: 11px;
  color: rgba(216, 243, 255, 0.65);
  letter-spacing: 0.06em;
  white-space: nowrap;
}

.dv-metric-badge.is-hex .dv-metric-badge__value strong {
  font-size: 18px;
}
</style>
