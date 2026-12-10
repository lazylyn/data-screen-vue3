<script setup lang="ts">
import { computed } from 'vue'
import type { DecorationProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'
import { useId } from '../../shared/use-id'

defineOptions({ name: 'DvDecoration9' })

const props = withDefaults(defineProps<DecorationProps>(), {
  color: () => ['#00c2ff', '#00c2ff'],
})

const uid = useId('dv-decoration-9')
const sweepId = `${uid}-sweep`

const first = computed(() => props.color[0] ?? '#00c2ff')
const second = computed(() => props.color[1] ?? first.value)
const glow = computed(() => withAlpha(first.value, 0.55))
</script>

<template>
  <div class="dv-decoration-9">
    <svg viewBox="0 0 100 100" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <linearGradient :id="sweepId" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" :stop-color="first" stop-opacity="0.45" />
          <stop offset="100%" :stop-color="first" stop-opacity="0" />
        </linearGradient>
      </defs>

      <circle cx="50" cy="50" r="46" :stroke="first" stroke-width="0.8" opacity="0.3" />
      <circle cx="50" cy="50" r="34" :stroke="second" stroke-width="0.8" stroke-dasharray="14 8" opacity="0.45" />
      <circle cx="50" cy="50" r="22" :stroke="first" stroke-width="0.8" opacity="0.35" />
      <path d="M50 6 V94 M6 50 H94" :stroke="first" stroke-width="0.6" opacity="0.22" />

      <g class="sweep">
        <path d="M50 50 L50 4 A46 46 0 0 1 88 26 Z" :fill="`url(#${sweepId})`" />
      </g>

      <circle cx="68" cy="30" r="2.2" :fill="second" :style="{ filter: `drop-shadow(0 0 5px ${glow})` }" class="blip b1" />
      <circle cx="30" cy="62" r="1.8" :fill="first" :style="{ filter: `drop-shadow(0 0 4px ${glow})` }" class="blip b2" />
      <circle cx="50" cy="50" r="2.6" :fill="first" :style="{ filter: `drop-shadow(0 0 5px ${glow})` }" />

      <circle cx="50" cy="50" r="46" :stroke="first" stroke-width="0.6" opacity="0.15" stroke-dasharray="2 6" />
    </svg>
  </div>
</template>

<style scoped>
.dv-decoration-9 {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 64px;
  overflow: hidden;
  pointer-events: none;
}

.dv-decoration-9 svg {
  width: 100%;
  height: 100%;
}

.sweep {
  transform-box: view-box;
  transform-origin: 50px 50px;
  animation: dv-decoration-9-sweep 3.6s linear infinite;
}

.blip {
  animation: dv-decoration-9-blink 2.4s ease-in-out infinite;
}

.b1 {
  animation-delay: -0.6s;
}

.b2 {
  animation-delay: -1.4s;
}

@keyframes dv-decoration-9-sweep {
  to {
    transform: rotate(360deg);
  }
}

@keyframes dv-decoration-9-blink {
  0%,
  100% {
    opacity: 0.2;
  }
  45% {
    opacity: 1;
  }
}
</style>
