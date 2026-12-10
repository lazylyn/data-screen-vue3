<script setup lang="ts">
import { computed } from 'vue'
import type { BorderBoxProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvBorderBox2' })

const props = withDefaults(defineProps<BorderBoxProps>(), {
  color: () => ['#00c2ff', '#00c2ff'],
  backgroundColor: 'transparent',
})

const rootStyle = computed<Record<string, string>>(() => {
  const first = props.color[0] ?? '#00c2ff'
  return {
    '--dv-border-color': first,
    '--dv-border-glow': withAlpha(first, 0.6),
    '--dv-border-line': withAlpha(first, 0.55),
    '--dv-border-soft': withAlpha(first, 0.08),
    backgroundColor: props.backgroundColor,
  }
})
</script>

<template>
  <div class="dv-border-box-2" :style="rootStyle">
    <span class="dv-border-box-2__line is-top" aria-hidden="true" />
    <span class="dv-border-box-2__line is-bottom" aria-hidden="true" />
    <span v-for="corner in ['tl', 'tr', 'bl', 'br']" :key="corner" class="dv-border-box-2__dot" :class="`is-${corner}`" aria-hidden="true" />
    <div class="dv-border-box-2__content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-border-box-2 {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border: 1px solid var(--dv-border-line);
  background:
    linear-gradient(180deg, var(--dv-border-soft), transparent 30%),
    transparent;
  box-shadow: inset 0 0 24px var(--dv-border-soft);
}

.dv-border-box-2__line {
  position: absolute;
  left: 18px;
  right: 18px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--dv-border-color), transparent);
  opacity: 0.8;
  pointer-events: none;
}

.dv-border-box-2__line.is-top {
  top: -1px;
}

.dv-border-box-2__line.is-bottom {
  bottom: -1px;
}

.dv-border-box-2__dot {
  position: absolute;
  width: 6px;
  height: 6px;
  background: var(--dv-border-color);
  box-shadow:
    0 0 6px var(--dv-border-glow),
    0 0 12px var(--dv-border-glow);
  pointer-events: none;
}

.dv-border-box-2__dot.is-tl {
  top: -3px;
  left: -3px;
}

.dv-border-box-2__dot.is-tr {
  top: -3px;
  right: -3px;
}

.dv-border-box-2__dot.is-bl {
  bottom: -3px;
  left: -3px;
}

.dv-border-box-2__dot.is-br {
  right: -3px;
  bottom: -3px;
}

.dv-border-box-2__content {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 10px;
  overflow: hidden;
}
</style>
