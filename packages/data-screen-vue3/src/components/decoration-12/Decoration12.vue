<script setup lang="ts">
import { computed } from 'vue'
import type { DecorationProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvDecoration12' })

const props = withDefaults(defineProps<DecorationProps>(), {
  color: () => ['#00c2ff', '#00c2ff'],
})

const first = computed(() => props.color[0] ?? '#00c2ff')
const second = computed(() => props.color[1] ?? first.value)
const glow = computed(() => withAlpha(first.value, 0.55))
</script>

<template>
  <div class="dv-decoration-12">
    <svg viewBox="0 0 100 100" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <path d="M18 4 H4 V18 M82 4 H96 V18 M96 82 V96 H82 M18 96 H4 V82" :stroke="first" stroke-width="1.2" opacity="0.75" stroke-linecap="round" />
      <circle cx="50" cy="50" r="33" :stroke="first" stroke-width="0.7" stroke-dasharray="2 5" opacity="0.5" />
      <circle cx="50" cy="50" r="24" :stroke="second" stroke-width="0.7" opacity="0.28" />

      <g class="orbit orbit-outer">
        <circle cx="50" cy="9" r="2.4" :fill="first" :style="{ filter: `drop-shadow(0 0 5px ${glow})` }" />
        <circle cx="50" cy="91" r="1.8" :fill="second" opacity="0.8" />
      </g>
      <g class="orbit orbit-inner">
        <circle cx="50" cy="24" r="1.8" :fill="second" :style="{ filter: `drop-shadow(0 0 4px ${glow})` }" />
      </g>

      <circle cx="50" cy="50" r="3" :fill="first" :style="{ filter: `drop-shadow(0 0 5px ${glow})` }" />
    </svg>
  </div>
</template>

<style scoped>
.dv-decoration-12 {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 64px;
  overflow: hidden;
  pointer-events: none;
}

.dv-decoration-12 svg {
  width: 100%;
  height: 100%;
}

.orbit {
  transform-box: view-box;
  transform-origin: 50px 50px;
}

.orbit-outer {
  animation: dv-decoration-12-spin 7s linear infinite;
}

.orbit-inner {
  animation: dv-decoration-12-spin 4.5s linear infinite reverse;
}

@keyframes dv-decoration-12-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
