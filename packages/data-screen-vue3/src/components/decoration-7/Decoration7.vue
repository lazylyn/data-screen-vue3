<script setup lang="ts">
import { computed } from 'vue'
import { useElementSize } from '../../shared/use-element-size'
import type { DecorationProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvDecoration7' })

const props = withDefaults(defineProps<DecorationProps>(), {
  color: () => ['#00c2ff', '#00c2ff'],
})

const { target, width, height } = useElementSize<HTMLDivElement>()

const first = computed(() => props.color[0] ?? '#00c2ff')
const second = computed(() => props.color[1] ?? first.value)
const glow = computed(() => withAlpha(first.value, 0.55))

const chevrons = computed(() => {
  const step = 26
  const count = Math.max(1, Math.floor(width.value / step))
  return Array.from({ length: count }, (_, index) => ({
    x: index * step + 6,
    delay: `${(index % 12) * 0.08}s`,
    color: index % 3 === 0 ? second.value : first.value,
  }))
})

const midY = computed(() => Math.max(0, height.value / 2 - 6))
</script>

<template>
  <div ref="target" class="dv-decoration-7">
    <svg v-if="width > 0 && height > 0" :width="width" :height="height" :viewBox="`0 0 ${width} ${height}`" fill="none" aria-hidden="true">
      <line :x1="0" :y1="height / 2" :x2="width" :y2="height / 2" :stroke="first" stroke-width="1" opacity="0.18" />
      <path
        v-for="(item, index) in chevrons"
        :key="index"
        d="M0 0 L6 6 L0 12"
        :transform="`translate(${item.x} ${midY})`"
        :stroke="item.color"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="chev"
        :style="{ animationDelay: item.delay, filter: `drop-shadow(0 0 4px ${glow})` }"
      />
    </svg>
  </div>
</template>

<style scoped>
.dv-decoration-7 {
  position: relative;
  width: 100%;
  height: 30px;
  overflow: hidden;
  pointer-events: none;
}

.chev {
  animation: dv-decoration-7-flow 1.8s ease-in-out infinite;
}

@keyframes dv-decoration-7-flow {
  0%,
  100% {
    opacity: 0.18;
  }
  45% {
    opacity: 1;
  }
}
</style>
