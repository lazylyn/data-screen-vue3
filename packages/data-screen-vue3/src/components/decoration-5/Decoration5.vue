<script setup lang="ts">
import { computed } from 'vue'
import type { Decoration5Props } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvDecoration5' })

const props = withDefaults(defineProps<Decoration5Props>(), {
  color: () => ['#00c2ff', '#00c2ff'],
  columns: 24,
  rows: 3,
})

const first = computed(() => props.color[0] ?? '#00c2ff')
const glow = computed(() => withAlpha(first.value, 0.6))

const cells = computed(() => {
  const total = Math.max(1, props.columns) * Math.max(1, props.rows)
  return Array.from({ length: total }, (_, index) => ({
    delay: `${((index * 37) % 23) / 10}s`,
    duration: `${1.2 + ((index * 13) % 9) / 10}s`,
  }))
})
</script>

<template>
  <div
    class="dv-decoration-5"
    :style="{
      '--dv-c1': first,
      '--dv-glow': glow,
      gridTemplateColumns: `repeat(${columns}, 1fr)`,
      gridTemplateRows: `repeat(${rows}, 1fr)`,
    }"
    aria-hidden="true"
  >
    <span
      v-for="(cell, index) in cells"
      :key="index"
      class="dv-decoration-5__cell"
      :style="{ animationDelay: cell.delay, animationDuration: cell.duration }"
    />
  </div>
</template>

<style scoped>
.dv-decoration-5 {
  display: grid;
  gap: 3px;
  width: 100%;
  height: 40px;
  overflow: hidden;
  pointer-events: none;
}

.dv-decoration-5__cell {
  border-radius: 1px;
  background: var(--dv-c1);
  opacity: 0.12;
  box-shadow: 0 0 4px var(--dv-glow);
  animation-name: dv-decoration-5-blink;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}

@keyframes dv-decoration-5-blink {
  0%,
  100% {
    opacity: 0.1;
  }
  45% {
    opacity: 0.9;
  }
  60% {
    opacity: 0.25;
  }
}
</style>
