<script setup lang="ts">
import { computed } from 'vue'
import { useElementSize } from '../../shared/use-element-size'
import type { DecorationProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvDecoration4' })

const props = withDefaults(defineProps<DecorationProps>(), {
  color: () => ['#00c2ff', '#00c2ff'],
})

const { target, width, height } = useElementSize<HTMLDivElement>()

const first = computed(() => props.color[0] ?? '#00c2ff')
const second = computed(() => props.color[1] ?? first.value)
const glow = computed(() => withAlpha(first.value, 0.6))
const cy = computed(() => height.value / 2)
const path = computed(() => `M0 ${cy.value} H${Math.max(width.value, 1)}`)
const dots = [0, 1, 2]
</script>

<template>
  <div ref="target" class="dv-decoration-4">
    <svg v-if="width > 0 && height > 0" :width="width" :height="height" :viewBox="`0 0 ${width} ${height}`" fill="none" aria-hidden="true">
      <line :x1="0" :y1="cy" :x2="width" :y2="cy" :stroke="first" stroke-width="1" stroke-dasharray="3 5" opacity="0.4" />
      <circle
        v-for="(_, index) in dots"
        :key="index"
        r="2.6"
        :fill="index === 1 ? second : first"
        :style="{ filter: `drop-shadow(0 0 5px ${glow})` }"
      >
        <animateMotion :path="path" :dur="`${3 + index * 0.6}s`" :begin="`${index * 0.7}s`" repeatCount="indefinite" />
      </circle>
    </svg>
  </div>
</template>

<style scoped>
.dv-decoration-4 {
  position: relative;
  width: 100%;
  height: 30px;
  overflow: hidden;
  pointer-events: none;
}
</style>
