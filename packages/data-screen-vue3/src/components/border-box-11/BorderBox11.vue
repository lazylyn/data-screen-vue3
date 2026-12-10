<script setup lang="ts">
import { computed } from 'vue'
import type { BorderBoxProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvBorderBox11' })

const props = withDefaults(defineProps<BorderBoxProps>(), {
  color: () => ['#00c2ff', '#00c2ff'],
  backgroundColor: 'transparent',
})

const rootStyle = computed<Record<string, string>>(() => {
  const first = props.color[0] ?? '#00c2ff'
  const second = props.color[1] ?? first
  return {
    '--dv-border-color': first,
    '--dv-border-color-2': second,
    '--dv-border-glow': withAlpha(first, 0.5),
    '--dv-border-soft': withAlpha(first, 0.16),
    backgroundColor: props.backgroundColor,
  }
})
</script>

<template>
  <div class="dv-border-box-11" :style="rootStyle">
    <svg class="dv-border-box-11__dash" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="98"
        height="98"
        :stroke="'var(--dv-border-color)'"
        stroke-width="1.5"
        stroke-dasharray="7 6"
        vector-effect="non-scaling-stroke"
        class="dv-border-box-11__dash-line"
      />
    </svg>
    <span v-for="corner in ['tl', 'tr', 'bl', 'br']" :key="corner" class="dv-border-box-11__corner" :class="`is-${corner}`" aria-hidden="true" />
    <div class="dv-border-box-11__content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-border-box-11 {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 50% 50%, var(--dv-border-soft), transparent 72%);
}

.dv-border-box-11__dash {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 0 4px var(--dv-border-glow));
  pointer-events: none;
}

.dv-border-box-11__dash-line {
  stroke: var(--dv-border-color);
  animation: dv-border-box-11-dash 18s linear infinite;
}

.dv-border-box-11__corner {
  position: absolute;
  width: 12px;
  height: 12px;
  background: var(--dv-border-color);
  box-shadow: 0 0 8px var(--dv-border-glow);
  pointer-events: none;
}

.dv-border-box-11__corner.is-tl {
  top: 0;
  left: 0;
}

.dv-border-box-11__corner.is-tr {
  top: 0;
  right: 0;
}

.dv-border-box-11__corner.is-bl {
  bottom: 0;
  left: 0;
}

.dv-border-box-11__corner.is-br {
  right: 0;
  bottom: 0;
}

.dv-border-box-11__content {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 14px;
  overflow: hidden;
}

@keyframes dv-border-box-11-dash {
  to {
    stroke-dashoffset: -260;
  }
}
</style>
