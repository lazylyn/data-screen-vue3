<script setup lang="ts">
import { computed } from 'vue'
import { useElementSize } from '../../shared/use-element-size'
import type { DecorationProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvDecoration1' })

const props = withDefaults(defineProps<DecorationProps>(), {
  color: () => ['#00c2ff', '#00c2ff'],
})

const { target, width, height } = useElementSize<HTMLDivElement>()

const first = computed(() => props.color[0] ?? '#00c2ff')
const second = computed(() => props.color[1] ?? first.value)
const cy = computed(() => height.value / 2)
const leftEnd = computed(() => Math.max(0, width.value / 2 - 26))
const rightStart = computed(() => width.value / 2 + 26)
const glow = computed(() => withAlpha(first.value, 0.5))
</script>

<template>
  <div ref="target" class="dv-decoration-1">
    <svg
      v-if="width > 0 && height > 0"
      :width="width"
      :height="height"
      :viewBox="`0 0 ${width} ${height}`"
      fill="none"
      aria-hidden="true"
    >
      <line
        :x1="0"
        :y1="cy"
        :x2="leftEnd"
        :y2="cy"
        :stroke="first"
        stroke-width="1"
        stroke-dasharray="4 5"
        opacity="0.55"
      />
      <line
        :x1="rightStart"
        :y1="cy"
        :x2="width"
        :y2="cy"
        :stroke="first"
        stroke-width="1"
        stroke-dasharray="4 5"
        opacity="0.55"
      />
      <circle :cx="width / 2" :cy="cy" r="2.5" :fill="first" class="dv-decoration-1__core" :style="{ filter: `drop-shadow(0 0 4px ${glow})` }" />
      <circle :cx="width / 2" :cy="cy" r="7" :stroke="first" stroke-width="1" opacity="0.55" class="dv-decoration-1__ring" />
      <circle :cx="width / 2" :cy="cy" r="12" :stroke="second" stroke-width="1" opacity="0.28" class="dv-decoration-1__ring is-slow" />
    </svg>
  </div>
</template>

<style scoped>
.dv-decoration-1 {
  position: relative;
  width: 100%;
  height: 30px;
  overflow: hidden;
  pointer-events: none;
}

.dv-decoration-1__core {
  transform-box: fill-box;
  transform-origin: center;
  animation: dv-decoration-1-pulse 1.8s ease-in-out infinite;
}

.dv-decoration-1__ring {
  transform-box: fill-box;
  transform-origin: center;
  animation: dv-decoration-1-ring 1.8s ease-out infinite;
}

.dv-decoration-1__ring.is-slow {
  animation-duration: 2.6s;
  animation-delay: 0.3s;
}

@keyframes dv-decoration-1-pulse {
  0%,
  100% {
    opacity: 0.55;
  }
  50% {
    opacity: 1;
  }
}

@keyframes dv-decoration-1-ring {
  0% {
    opacity: 0.5;
    transform: scale(0.7);
  }
  70% {
    opacity: 0;
    transform: scale(1.6);
  }
  100% {
    opacity: 0;
    transform: scale(1.6);
  }
}
</style>
