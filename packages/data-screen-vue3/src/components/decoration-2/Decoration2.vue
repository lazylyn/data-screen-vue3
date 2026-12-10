<script setup lang="ts">
import { computed } from 'vue'
import { useElementSize } from '../../shared/use-element-size'
import type { DecorationProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvDecoration2' })

const props = withDefaults(defineProps<DecorationProps>(), {
  color: () => ['#00c2ff', '#00c2ff'],
})

const { target, width, height } = useElementSize<HTMLDivElement>()

const first = computed(() => props.color[0] ?? '#00c2ff')
const second = computed(() => props.color[1] ?? first.value)
const glow = computed(() => withAlpha(first.value, 0.55))

const path = computed(() => {
  const w = Math.max(width.value, 1)
  const h = Math.max(height.value, 1)
  const middle = h * 0.55
  const high = h * 0.18
  const low = h * 0.86
  return `M0 ${middle} H${w * 0.16} L${w * 0.2} ${high} H${w * 0.8} L${w * 0.84} ${low} H${w}`
})
</script>

<template>
  <div ref="target" class="dv-decoration-2">
    <svg
      v-if="width > 0 && height > 0"
      :width="width"
      :height="height"
      :viewBox="`0 0 ${width} ${height}`"
      fill="none"
      aria-hidden="true"
    >
      <path :d="path" :stroke="first" stroke-width="1" opacity="0.28" />
      <path
        :d="path"
        :stroke="second"
        stroke-width="2"
        stroke-linecap="round"
        stroke-dasharray="46 420"
        class="dv-decoration-2__flow"
        :style="{ filter: `drop-shadow(0 0 4px ${glow})` }"
      />
      <circle :cx="width * 0.2" :cy="height * 0.18" r="2.5" :fill="second" opacity="0.9" />
      <circle :cx="width * 0.84" :cy="height * 0.86" r="2.5" :fill="first" opacity="0.9" />
    </svg>
  </div>
</template>

<style scoped>
.dv-decoration-2 {
  position: relative;
  width: 100%;
  height: 30px;
  overflow: hidden;
  pointer-events: none;
}

.dv-decoration-2__flow {
  animation: dv-decoration-2-flow 2.8s linear infinite;
}

@keyframes dv-decoration-2-flow {
  from {
    stroke-dashoffset: 0;
  }
  to {
    stroke-dashoffset: -466;
  }
}
</style>
