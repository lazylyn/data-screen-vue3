<script setup lang="ts">
import { computed } from 'vue'
import type { DecorationProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvDecoration11' })

const props = withDefaults(defineProps<DecorationProps>(), {
  color: () => ['#00c2ff', '#00c2ff'],
})

const first = computed(() => props.color[0] ?? '#00c2ff')
const second = computed(() => props.color[1] ?? first.value)
const glow = computed(() => withAlpha(first.value, 0.5))

const wave = 'M0 30 Q37.5 10 75 30 T150 30 T225 30 T300 30'
const waveSoft = 'M0 40 Q37.5 24 75 40 T150 40 T225 40 T300 40'
</script>

<template>
  <div class="dv-decoration-11">
    <svg viewBox="0 0 300 60" fill="none" preserveAspectRatio="none" aria-hidden="true">
      <path :d="waveSoft" :stroke="first" stroke-width="1" opacity="0.18" />
      <path :d="wave" :stroke="first" stroke-width="1" opacity="0.45" />
      <path
        :d="wave"
        :stroke="second"
        stroke-width="2"
        stroke-linecap="round"
        stroke-dasharray="44 256"
        class="dv-decoration-11__flow"
        :style="{ filter: `drop-shadow(0 0 5px ${glow})` }"
      />
      <line x1="0" y1="4" x2="0" y2="56" :stroke="first" stroke-width="1" opacity="0.25" />
      <line x1="300" y1="4" x2="300" y2="56" :stroke="first" stroke-width="1" opacity="0.25" />
      <line x1="75" y1="22" x2="75" y2="38" :stroke="first" stroke-width="1" opacity="0.3" />
      <line x1="150" y1="22" x2="150" y2="38" :stroke="first" stroke-width="1" opacity="0.3" />
      <line x1="225" y1="22" x2="225" y2="38" :stroke="first" stroke-width="1" opacity="0.3" />
    </svg>
  </div>
</template>

<style scoped>
.dv-decoration-11 {
  width: 100%;
  height: 36px;
  overflow: hidden;
  pointer-events: none;
}

.dv-decoration-11 svg {
  display: block;
  width: 100%;
  height: 100%;
}

.dv-decoration-11__flow {
  animation: dv-decoration-11-flow 3s linear infinite;
}

@keyframes dv-decoration-11-flow {
  from {
    stroke-dashoffset: 0;
  }
  to {
    stroke-dashoffset: -300;
  }
}
</style>
