<script setup lang="ts">
import { computed } from 'vue'
import type { DecorationProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvDecoration8' })

const props = withDefaults(defineProps<DecorationProps>(), {
  color: () => ['#00c2ff', '#00c2ff'],
})

const first = computed(() => props.color[0] ?? '#00c2ff')
const second = computed(() => props.color[1] ?? first.value)
const glow = computed(() => withAlpha(first.value, 0.6))
</script>

<template>
  <div class="dv-decoration-8">
    <svg viewBox="0 0 100 100" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <circle cx="50" cy="50" r="46" :stroke="withAlpha(first, 0.25)" stroke-width="1" />
      <circle cx="50" cy="50" r="46" :stroke="first" stroke-width="1.6" stroke-dasharray="56 34" stroke-linecap="round" class="ring-1" />
      <circle cx="50" cy="50" r="36" :stroke="second" stroke-width="1.2" stroke-dasharray="18 26" opacity="0.8" class="ring-2" />
      <circle cx="50" cy="50" r="24" :stroke="first" stroke-width="1.2" stroke-dasharray="8 16" opacity="0.9" class="ring-3" />
      <path d="M50 42 58 50 50 58 42 50Z" :fill="first" :style="{ filter: `drop-shadow(0 0 5px ${glow})` }" />
    </svg>
  </div>
</template>

<style scoped>
.dv-decoration-8 {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 60px;
  overflow: hidden;
  pointer-events: none;
}

.dv-decoration-8 svg {
  width: 100%;
  height: 100%;
}

.dv-decoration-8 circle {
  transform-box: fill-box;
  transform-origin: center;
}

.ring-1 {
  animation: dv-decoration-8-spin 6s linear infinite;
}

.ring-2 {
  animation: dv-decoration-8-spin 4s linear infinite reverse;
}

.ring-3 {
  animation: dv-decoration-8-spin 2.6s linear infinite;
}

@keyframes dv-decoration-8-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
