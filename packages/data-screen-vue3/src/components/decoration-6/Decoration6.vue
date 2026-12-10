<script setup lang="ts">
import { computed } from 'vue'
import type { DecorationProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvDecoration6' })

const props = withDefaults(defineProps<DecorationProps>(), {
  color: () => ['#00c2ff', '#00c2ff'],
})

const first = computed(() => props.color[0] ?? '#00c2ff')
const second = computed(() => props.color[1] ?? first.value)
const glow = computed(() => withAlpha(first.value, 0.55))
</script>

<template>
  <div class="dv-decoration-6">
    <svg viewBox="0 0 100 100" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect x="18" y="18" width="64" height="64" rx="2" :stroke="first" stroke-width="0.8" stroke-dasharray="12 7" opacity="0.5" class="diamond d1" />
      <rect x="30" y="30" width="40" height="40" rx="2" :stroke="second" stroke-width="1.2" stroke-dasharray="7 5" opacity="0.8" class="diamond d2" />
      <rect x="41" y="41" width="18" height="18" rx="1" :stroke="first" stroke-width="1.4" opacity="0.95" class="diamond d3" />
      <circle cx="50" cy="50" r="3" :fill="first" :style="{ filter: `drop-shadow(0 0 4px ${glow})` }" />
    </svg>
  </div>
</template>

<style scoped>
.dv-decoration-6 {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 60px;
  overflow: hidden;
  pointer-events: none;
}

.dv-decoration-6 svg {
  width: 100%;
  height: 100%;
}

.diamond {
  transform-box: fill-box;
  transform-origin: center;
  transform: rotate(45deg);
}

.d1 {
  animation: dv-decoration-6-spin 12s linear infinite;
}

.d2 {
  animation: dv-decoration-6-spin 8s linear infinite reverse;
}

.d3 {
  animation: dv-decoration-6-spin 5s linear infinite;
}

@keyframes dv-decoration-6-spin {
  from {
    transform: rotate(45deg);
  }
  to {
    transform: rotate(405deg);
  }
}
</style>
