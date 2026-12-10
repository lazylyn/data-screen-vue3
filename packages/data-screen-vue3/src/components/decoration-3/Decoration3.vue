<script setup lang="ts">
import { computed } from 'vue'
import type { DecorationProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvDecoration3' })

const props = withDefaults(defineProps<DecorationProps>(), {
  color: () => ['#00c2ff', '#00c2ff'],
})

const first = computed(() => props.color[0] ?? '#00c2ff')
const second = computed(() => props.color[1] ?? first.value)
const glow = computed(() => withAlpha(first.value, 0.55))
</script>

<template>
  <div class="dv-decoration-3">
    <svg viewBox="0 0 100 100" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <circle cx="50" cy="50" r="46" :stroke="first" stroke-width="0.8" stroke-dasharray="30 18" opacity="0.35" class="is-reverse" />
      <circle cx="50" cy="50" r="36" :stroke="second" stroke-width="1" stroke-dasharray="18 12" opacity="0.65" />
      <circle cx="50" cy="50" r="26" :stroke="first" stroke-width="1.4" stroke-dasharray="10 8" opacity="0.85" class="is-reverse is-fast" />
      <circle cx="50" cy="50" r="3" :fill="first" :style="{ filter: `drop-shadow(0 0 3px ${glow})` }" />
    </svg>
  </div>
</template>

<style scoped>
.dv-decoration-3 {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 60px;
  overflow: hidden;
  pointer-events: none;
}

.dv-decoration-3 svg {
  width: 100%;
  height: 100%;
  max-height: 100%;
}

.dv-decoration-3 circle {
  transform-box: fill-box;
  transform-origin: center;
  animation: dv-decoration-3-spin 8s linear infinite;
}

.dv-decoration-3 circle.is-reverse {
  animation-direction: reverse;
}

.dv-decoration-3 circle.is-fast {
  animation-duration: 4s;
}

@keyframes dv-decoration-3-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
