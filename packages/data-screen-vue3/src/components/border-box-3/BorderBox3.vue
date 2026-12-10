<script setup lang="ts">
import { computed } from 'vue'
import type { BorderBoxProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvBorderBox3' })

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
    '--dv-border-soft': withAlpha(first, 0.2),
    backgroundColor: props.backgroundColor,
  }
})

const corners = ['tl', 'tr', 'bl', 'br'] as const
</script>

<template>
  <div class="dv-border-box-3" :style="rootStyle">
    <span class="dv-border-box-3__edge is-top" aria-hidden="true" />
    <span class="dv-border-box-3__edge is-bottom" aria-hidden="true" />
    <span class="dv-border-box-3__edge is-left" aria-hidden="true" />
    <span class="dv-border-box-3__edge is-right" aria-hidden="true" />
    <span
      v-for="corner in corners"
      :key="corner"
      class="dv-border-box-3__corner"
      :class="`is-${corner}`"
      aria-hidden="true"
    />
    <div class="dv-border-box-3__content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-border-box-3 {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border: 1px solid var(--dv-border-soft);
  background: radial-gradient(circle at 50% 0, var(--dv-border-soft), transparent 60%);
}

.dv-border-box-3__edge {
  position: absolute;
  background-size: 220% 100%;
  opacity: 0.95;
  pointer-events: none;
  animation: dv-border-box-3-flow-x 3.4s linear infinite;
}

.dv-border-box-3__edge.is-top,
.dv-border-box-3__edge.is-bottom {
  right: 9%;
  left: 9%;
  height: 1px;
  background-image: linear-gradient(90deg, transparent, var(--dv-border-color), transparent);
}

.dv-border-box-3__edge.is-top {
  top: -1px;
}

.dv-border-box-3__edge.is-bottom {
  bottom: -1px;
  animation-delay: -1.7s;
}

.dv-border-box-3__edge.is-left,
.dv-border-box-3__edge.is-right {
  top: 12%;
  bottom: 12%;
  width: 1px;
  background-image: linear-gradient(180deg, transparent, var(--dv-border-color-2), transparent);
  background-size: 100% 220%;
  animation-name: dv-border-box-3-flow-y;
}

.dv-border-box-3__edge.is-left {
  left: -1px;
  animation-delay: -0.9s;
}

.dv-border-box-3__edge.is-right {
  right: -1px;
  animation-delay: -2.5s;
}

.dv-border-box-3__corner {
  position: absolute;
  width: 12px;
  height: 12px;
  border-color: var(--dv-border-color);
  border-style: solid;
  filter: drop-shadow(0 0 5px var(--dv-border-glow));
  pointer-events: none;
}

.dv-border-box-3__corner.is-tl {
  top: -1px;
  left: -1px;
  border-width: 2px 0 0 2px;
}

.dv-border-box-3__corner.is-tr {
  top: -1px;
  right: -1px;
  border-width: 2px 2px 0 0;
}

.dv-border-box-3__corner.is-bl {
  bottom: -1px;
  left: -1px;
  border-width: 0 0 2px 2px;
}

.dv-border-box-3__corner.is-br {
  right: -1px;
  bottom: -1px;
  border-width: 0 2px 2px 0;
}

.dv-border-box-3__content {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 12px;
  overflow: hidden;
}

@keyframes dv-border-box-3-flow-x {
  0% {
    background-position: 220% 0;
  }
  100% {
    background-position: -220% 0;
  }
}

@keyframes dv-border-box-3-flow-y {
  0% {
    background-position: 0 220%;
  }
  100% {
    background-position: 0 -220%;
  }
}
</style>
