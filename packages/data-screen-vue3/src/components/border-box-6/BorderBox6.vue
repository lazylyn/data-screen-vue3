<script setup lang="ts">
import { computed } from 'vue'
import type { BorderBoxProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvBorderBox6' })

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
    '--dv-border-glow': withAlpha(first, 0.55),
    '--dv-border-soft': withAlpha(first, 0.16),
    backgroundColor: props.backgroundColor,
  }
})

const nodes = ['tl', 'tc', 'tr', 'ml', 'mr', 'bl', 'bc', 'br'] as const
</script>

<template>
  <div class="dv-border-box-6" :style="rootStyle">
    <span v-for="node in nodes" :key="node" class="dv-border-box-6__node" :class="`is-${node}`" aria-hidden="true" />
    <div class="dv-border-box-6__content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-border-box-6 {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border: 1px solid var(--dv-border-soft);
  background:
    linear-gradient(180deg, var(--dv-border-soft), transparent 25%),
    linear-gradient(0deg, var(--dv-border-soft), transparent 20%);
  box-shadow: inset 0 0 24px rgba(0, 0, 0, 0.35);
}

.dv-border-box-6__node {
  position: absolute;
  width: 6px;
  height: 6px;
  background: var(--dv-border-color);
  box-shadow:
    0 0 6px var(--dv-border-glow),
    0 0 12px var(--dv-border-glow);
  transform: rotate(45deg);
  pointer-events: none;
}

.dv-border-box-6__node.is-tl {
  top: -3px;
  left: -3px;
}

.dv-border-box-6__node.is-tc {
  top: -3px;
  left: calc(50% - 3px);
}

.dv-border-box-6__node.is-tr {
  top: -3px;
  right: -3px;
}

.dv-border-box-6__node.is-ml {
  top: calc(50% - 3px);
  left: -3px;
}

.dv-border-box-6__node.is-mr {
  top: calc(50% - 3px);
  right: -3px;
}

.dv-border-box-6__node.is-bl {
  bottom: -3px;
  left: -3px;
}

.dv-border-box-6__node.is-bc {
  bottom: -3px;
  left: calc(50% - 3px);
}

.dv-border-box-6__node.is-br {
  right: -3px;
  bottom: -3px;
}

.dv-border-box-6__content {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 12px;
  overflow: hidden;
}
</style>
