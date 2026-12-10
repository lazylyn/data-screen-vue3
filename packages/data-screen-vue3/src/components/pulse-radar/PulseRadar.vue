<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import { useId } from '../../shared/use-id'
import type { PulseRadarProps } from './types'

defineOptions({ name: 'DvPulseRadar' })

const props = withDefaults(defineProps<PulseRadarProps>(), {
  blips: () => [
    { angle: 35, distance: 62, label: 'A' },
    { angle: 128, distance: 44, label: 'B' },
    { angle: 238, distance: 72, label: 'C' },
    { angle: 312, distance: 30, label: 'D' },
  ],
  color: '#00e4ff',
  speed: 4,
  showLabels: true,
})

const uid = useId('dv-radar')
const sweepId = `${uid}-sweep`

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-radar-color': props.color,
  '--dv-radar-soft': withAlpha(props.color, 0.16),
  '--dv-radar-glow': withAlpha(props.color, 0.45),
  '--dv-radar-duration': `${Math.max(1.5, props.speed)}s`,
}))

const blips = computed(() =>
  props.blips.map((blip) => {
    const angle = ((blip.angle - 90) * Math.PI) / 180
    const radius = (Math.min(100, Math.max(0, blip.distance)) / 100) * 88
    return {
      ...blip,
      x: 100 + Math.cos(angle) * radius,
      y: 100 + Math.sin(angle) * radius,
      color: blip.color ?? props.color,
    }
  }),
)
</script>

<template>
  <div class="dv-pulse-radar" :style="rootStyle">
    <svg viewBox="0 0 200 200" fill="none" role="img" aria-label="雷达扫描图">
      <defs>
        <linearGradient :id="sweepId" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" :stop-color="color" stop-opacity="0.55" />
          <stop offset="100%" :stop-color="color" stop-opacity="0" />
        </linearGradient>
      </defs>

      <circle cx="100" cy="100" r="94" :stroke="color" stroke-opacity="0.22" stroke-width="0.8" />
      <circle cx="100" cy="100" r="72" :stroke="color" stroke-opacity="0.18" stroke-width="0.8" stroke-dasharray="2 4" />
      <circle cx="100" cy="100" r="48" :stroke="color" stroke-opacity="0.16" stroke-width="0.8" />
      <circle cx="100" cy="100" r="24" :stroke="color" stroke-opacity="0.14" stroke-width="0.8" />

      <path d="M100 6 V194 M6 100 H194" :stroke="color" stroke-opacity="0.12" stroke-width="0.7" />
      <path d="M100 100 L100 12" :stroke="color" stroke-opacity="0.3" stroke-width="0.8" />

      <g class="dv-pulse-radar__sweep">
        <path d="M100 100 L100 12 A88 88 0 0 1 162 38 Z" :fill="`url(#${sweepId})`" />
        <path d="M100 100 L100 12" :stroke="color" stroke-width="1.2" stroke-opacity="0.8" />
      </g>

      <g v-for="blip in blips" :key="blip.label ?? `${blip.angle}-${blip.distance}`">
        <circle :cx="blip.x" :cy="blip.y" r="6" :fill="blip.color" opacity="0.12" class="dv-pulse-radar__halo" />
        <circle :cx="blip.x" :cy="blip.y" r="2.4" :fill="blip.color" class="dv-pulse-radar__blip" />
        <text
          v-if="showLabels && blip.label"
          :x="blip.x + 6"
          :y="blip.y - 5"
          :fill="blip.color"
          font-size="6"
          opacity="0.85"
        >{{ blip.label }}</text>
      </g>

      <circle cx="100" cy="100" r="3" :fill="color" class="dv-pulse-radar__core" />
    </svg>
  </div>
</template>

<style scoped>
.dv-pulse-radar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 160px;
  background: radial-gradient(circle at 50% 50%, var(--dv-radar-soft), transparent 65%);
}

.dv-pulse-radar svg {
  width: 100%;
  height: 100%;
  max-height: 100%;
  filter: drop-shadow(0 0 12px var(--dv-radar-glow));
}

.dv-pulse-radar__sweep {
  transform-box: view-box;
  transform-origin: 100px 100px;
  animation: dv-pulse-radar-spin var(--dv-radar-duration) linear infinite;
}

.dv-pulse-radar__blip,
.dv-pulse-radar__core {
  filter: drop-shadow(0 0 4px var(--dv-radar-glow));
}

.dv-pulse-radar__halo {
  transform-box: fill-box;
  transform-origin: center;
  animation: dv-pulse-radar-pulse 2.4s ease-out infinite;
}

@keyframes dv-pulse-radar-spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes dv-pulse-radar-pulse {
  0% {
    opacity: 0.45;
    transform: scale(0.6);
  }
  100% {
    opacity: 0;
    transform: scale(2.2);
  }
}
</style>
