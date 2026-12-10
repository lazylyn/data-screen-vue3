<script setup lang="ts">
import { computed } from 'vue'
import { clamp } from '../../shared/format'
import type { PercentPondProps } from './types'

defineOptions({ name: 'DvPercentPond' })

const props = withDefaults(defineProps<PercentPondProps>(), {
  value: 0,
  color: '#00c2ff',
  trackColor: 'rgba(0, 194, 255, 0.15)',
  lineWidth: 12,
  showText: true,
  textColor: '#ffffff',
  fontSize: 26,
  formatter: undefined,
})

const radius = 88
const circumference = 2 * Math.PI * radius

const percent = computed(() => clamp(Number(props.value) || 0, 0, 100))
const dashOffset = computed(() => circumference * (1 - percent.value / 100))
const text = computed(() =>
  props.formatter ? props.formatter(percent.value) : `${Math.round(percent.value)}%`,
)
</script>

<template>
  <div class="dv-percent-pond" role="img" :aria-label="`进度 ${Math.round(percent)}%`">
    <svg viewBox="0 0 200 200" fill="none">
      <circle
        cx="100"
        cy="100"
        :r="radius"
        :stroke="trackColor"
        :stroke-width="lineWidth"
      />
      <circle
        cx="100"
        cy="100"
        :r="radius"
        :stroke="color"
        :stroke-width="lineWidth"
        stroke-linecap="round"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="dashOffset"
        transform="rotate(-90 100 100)"
        class="dv-percent-pond__progress"
        :style="{ filter: `drop-shadow(0 0 6px ${color})` }"
      />
      <text
        v-if="showText"
        x="100"
        y="108"
        text-anchor="middle"
        :fill="textColor"
        :font-size="fontSize"
        font-weight="600"
        class="dv-percent-pond__text"
      >
        {{ text }}
      </text>
    </svg>
  </div>
</template>

<style scoped>
.dv-percent-pond {
  width: 100%;
  height: 100%;
  min-height: 40px;
}

.dv-percent-pond svg {
  display: block;
  width: 100%;
  height: 100%;
}

.dv-percent-pond__progress {
  transition: stroke-dashoffset 0.9s cubic-bezier(0.4, 0, 0.2, 1);
}

.dv-percent-pond__text {
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-variant-numeric: tabular-nums;
  text-shadow: 0 1px 4px rgba(0, 21, 41, 0.75);
}
</style>
