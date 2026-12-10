<script setup lang="ts">
import { computed } from 'vue'
import { formatNumber } from '../../shared/format'
import { withAlpha } from '../../shared/color'
import type { CenterRotateMetric, CenterRotateProps } from './types'

defineOptions({ name: 'DvCenterRotate' })

const props = withDefaults(defineProps<CenterRotateProps>(), {
  title: '销售总额',
  value: 568971401,
  unit: '',
  metrics: () => [
    { label: '同比', value: 89 },
    { label: '完成率', value: 89 },
    { label: '售罄率', value: 89 },
    { label: '折扣率', value: 89 },
  ],
  color: '#00c2ff',
  speed: 20,
})

const colors = ['#ffb347', '#00e4ff', '#ff7a45', '#31e6a8']

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-rotate-color': props.color,
  '--dv-rotate-glow': withAlpha(props.color, 0.35),
  '--dv-rotate-soft': withAlpha(props.color, 0.12),
  '--dv-rotate-duration': `${Math.max(6, props.speed)}s`,
}))

const displayValue = computed(() =>
  typeof props.value === 'number' ? formatNumber(props.value, 0) : props.value,
)

const items = computed(() => props.metrics.slice(0, 4))

function metricColor(metric: CenterRotateMetric, index: number): string {
  return metric.color ?? colors[index % colors.length]
}

function metricPercent(metric: CenterRotateMetric): number {
  return Math.max(0, Math.min(100, Math.round(metric.value)))
}
</script>

<template>
  <div class="dv-center-rotate" :style="rootStyle">
    <span class="dv-center-rotate__halo" aria-hidden="true" />

    <span v-for="index in 3" :key="index" class="dv-center-rotate__orbit" :class="`is-${index}`" aria-hidden="true" />

    <div class="dv-center-rotate__sphere">
      <span class="dv-center-rotate__sphere-grid" aria-hidden="true" />
      <span class="dv-center-rotate__label">{{ title }}</span>
      <strong class="dv-center-rotate__value">{{ displayValue }}<em v-if="unit">{{ unit }}</em></strong>
    </div>

    <div
      v-for="(metric, index) in items"
      :key="metric.label"
      class="dv-center-rotate__metric"
      :class="`is-${index}`"
    >
      <div class="dv-center-rotate__ring-box">
        <span
          class="dv-center-rotate__ring"
          :style="{
            background: `conic-gradient(${metricColor(metric, index)} ${metricPercent(metric)}%, rgba(255, 255, 255, 0.08) ${metricPercent(metric)}% 100%)`,
            boxShadow: `0 0 12px ${withAlpha(metricColor(metric, index), 0.35)}`,
          }"
          aria-hidden="true"
        />
        <span class="dv-center-rotate__percent" :style="{ color: metricColor(metric, index) }">
          {{ metricPercent(metric) }}%
        </span>
      </div>
      <span class="dv-center-rotate__metric-label">{{ metric.label }}</span>
    </div>
  </div>
</template>

<style scoped>
.dv-center-rotate {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 320px;
  overflow: hidden;
  perspective: 760px;
  background: radial-gradient(circle at 50% 52%, var(--dv-rotate-soft), transparent 62%);
}

.dv-center-rotate__halo {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 58%;
  aspect-ratio: 1;
  background: radial-gradient(circle, var(--dv-rotate-glow), transparent 68%);
  border-radius: 50%;
  filter: blur(6px);
  opacity: 0.65;
  transform: translate(-50%, -50%);
}

.dv-center-rotate__orbit {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 58%;
  aspect-ratio: 1;
  border: 1px dashed rgba(0, 194, 255, 0.4);
  border-radius: 50%;
  transform-style: preserve-3d;
  transform: translate(-50%, -50%) rotateX(72deg) rotateZ(0);
  animation: dv-center-rotate-spin var(--dv-rotate-duration) linear infinite;
}

.dv-center-rotate__orbit.is-1 {
  max-width: 380px;
  box-shadow: inset 0 0 18px rgba(0, 194, 255, 0.12);
}

.dv-center-rotate__orbit.is-2 {
  width: 42%;
  max-width: 270px;
  border-color: rgba(124, 245, 255, 0.28);
  animation-duration: calc(var(--dv-rotate-duration) * 0.7);
  animation-direction: reverse;
}

.dv-center-rotate__orbit.is-3 {
  width: 28%;
  max-width: 190px;
  border-color: rgba(0, 228, 255, 0.55);
  animation-duration: calc(var(--dv-rotate-duration) * 0.55);
}

.dv-center-rotate__sphere {
  position: absolute;
  top: 50%;
  left: 50%;
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  justify-content: center;
  width: 168px;
  height: 168px;
  overflow: hidden;
  color: #eafcff;
  background:
    radial-gradient(circle at 35% 30%, rgba(124, 245, 255, 0.5), transparent 45%),
    radial-gradient(circle at 65% 75%, rgba(0, 104, 255, 0.55), transparent 55%),
    #07182b;
  border: 1px solid rgba(0, 194, 255, 0.5);
  border-radius: 50%;
  box-shadow:
    0 0 26px rgba(0, 194, 255, 0.35),
    inset 0 0 30px rgba(0, 194, 255, 0.2);
  transform: translate(-50%, -50%);
}

.dv-center-rotate__sphere-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(124, 245, 255, 0.12) 1px, transparent 1px),
    linear-gradient(90deg, rgba(124, 245, 255, 0.12) 1px, transparent 1px);
  background-size: 22px 22px;
  border-radius: 50%;
  opacity: 0.7;
  transform: rotate(-16deg) scale(1.25);
}

.dv-center-rotate__label {
  position: relative;
  z-index: 1;
  font-size: 12px;
  color: rgba(234, 252, 255, 0.7);
  letter-spacing: 0.12em;
}

.dv-center-rotate__value {
  position: relative;
  z-index: 1;
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 24px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #ffffff;
  text-shadow: 0 0 12px rgba(0, 228, 255, 0.65);
}

.dv-center-rotate__value em {
  margin-left: 2px;
  font-size: 11px;
  font-style: normal;
  color: rgba(234, 252, 255, 0.6);
}

.dv-center-rotate__metric {
  position: absolute;
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  width: 86px;
}

.dv-center-rotate__metric.is-0 {
  top: 3%;
  left: 4%;
}

.dv-center-rotate__metric.is-1 {
  top: 3%;
  right: 4%;
}

.dv-center-rotate__metric.is-2 {
  bottom: 3%;
  left: 4%;
}

.dv-center-rotate__metric.is-3 {
  right: 4%;
  bottom: 3%;
}

.dv-center-rotate__ring-box {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 68px;
  height: 68px;
}

.dv-center-rotate__ring {
  position: absolute;
  inset: 0;
  display: block;
  border-radius: 50%;
  mask: radial-gradient(farthest-side, transparent calc(100% - 5px), #000 calc(100% - 5px));
  -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 5px), #000 calc(100% - 5px));
  animation: dv-center-rotate-pulse 3.2s ease-in-out infinite;
}

.dv-center-rotate__percent {
  position: relative;
  z-index: 1;
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 15px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.dv-center-rotate__metric-label {
  font-size: 11px;
  color: rgba(216, 243, 255, 0.62);
  letter-spacing: 0.06em;
}

@keyframes dv-center-rotate-spin {
  from {
    transform: translate(-50%, -50%) rotateX(72deg) rotateZ(0);
  }
  to {
    transform: translate(-50%, -50%) rotateX(72deg) rotateZ(360deg);
  }
}

@keyframes dv-center-rotate-pulse {
  0%,
  100% {
    opacity: 0.75;
  }
  50% {
    opacity: 1;
  }
}

@media (max-width: 520px) {
  .dv-center-rotate__sphere {
    width: 132px;
    height: 132px;
  }

  .dv-center-rotate__value {
    font-size: 19px;
  }

  .dv-center-rotate__ring-box {
    width: 54px;
    height: 54px;
  }

  .dv-center-rotate__percent {
    font-size: 13px;
  }
}
</style>
