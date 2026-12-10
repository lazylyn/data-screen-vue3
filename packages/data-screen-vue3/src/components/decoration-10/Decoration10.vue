<script setup lang="ts">
import { computed } from 'vue'
import type { Decoration10Props } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvDecoration10' })

const props = withDefaults(defineProps<Decoration10Props>(), {
  color: () => ['#00c2ff', '#00c2ff'],
  bars: 28,
})

const first = computed(() => props.color[0] ?? '#00c2ff')
const second = computed(() => props.color[1] ?? first.value)
const glow = computed(() => withAlpha(first.value, 0.45))

const items = computed(() => {
  const count = Math.max(4, props.bars)
  return Array.from({ length: count }, (_, index) => ({
    height: `${24 + ((index * 37) % 72)}%`,
    delay: `-${((index * 7) % 13) / 10}s`,
    duration: `${0.9 + ((index * 3) % 5) * 0.16}s`,
  }))
})
</script>

<template>
  <div class="dv-decoration-10" :style="{ '--dv-c1': first, '--dv-c2': second, '--dv-glow': glow }" aria-hidden="true">
    <span
      v-for="(item, index) in items"
      :key="index"
      class="dv-decoration-10__bar"
      :style="{ height: item.height, animationDelay: item.delay, animationDuration: item.duration }"
    />
  </div>
</template>

<style scoped>
.dv-decoration-10 {
  display: flex;
  gap: 3px;
  align-items: flex-end;
  width: 100%;
  height: 40px;
  overflow: hidden;
  pointer-events: none;
}

.dv-decoration-10__bar {
  flex: 1;
  min-width: 2px;
  background: linear-gradient(180deg, var(--dv-c2), var(--dv-c1));
  border-radius: 1px;
  box-shadow: 0 0 5px var(--dv-glow);
  opacity: 0.65;
  transform-origin: center bottom;
  animation-name: dv-decoration-10-pulse;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}

@keyframes dv-decoration-10-pulse {
  0%,
  100% {
    opacity: 0.5;
    transform: scaleY(0.72);
  }
  50% {
    opacity: 1;
    transform: scaleY(1);
  }
}
</style>
