<script setup lang="ts">
import { computed } from 'vue'
import type { BorderBoxProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvBorderBox5' })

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
    '--dv-border-soft': withAlpha(first, 0.22),
    '--dv-border-line': withAlpha(first, 0.5),
    backgroundColor: props.backgroundColor,
  }
})
</script>

<template>
  <div class="dv-border-box-5" :style="rootStyle">
    <span class="dv-border-box-5__glow" aria-hidden="true" />
    <div class="dv-border-box-5__inner">
      <slot />
    </div>
    <span v-for="corner in ['tl', 'tr', 'bl', 'br']" :key="corner" class="dv-border-box-5__corner" :class="`is-${corner}`" aria-hidden="true" />
  </div>
</template>

<style scoped>
.dv-border-box-5 {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border: 1px solid var(--dv-border-soft);
  background: linear-gradient(180deg, var(--dv-border-soft), transparent 45%);
}

.dv-border-box-5::before {
  position: absolute;
  inset: 4px;
  border: 1px solid var(--dv-border-line);
  content: '';
  opacity: 0.7;
  pointer-events: none;
}

.dv-border-box-5__glow {
  position: absolute;
  top: -1px;
  right: 15%;
  left: 15%;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--dv-border-color-2), transparent);
  filter: drop-shadow(0 0 6px var(--dv-border-glow));
  pointer-events: none;
}

.dv-border-box-5__inner {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 12px;
  overflow: hidden;
}

.dv-border-box-5__corner {
  position: absolute;
  width: 22px;
  height: 22px;
  border-color: var(--dv-border-color);
  border-style: solid;
  filter: drop-shadow(0 0 5px var(--dv-border-glow));
  pointer-events: none;
}

.dv-border-box-5__corner.is-tl {
  top: 4px;
  left: 4px;
  border-width: 2px 0 0 2px;
}

.dv-border-box-5__corner.is-tr {
  top: 4px;
  right: 4px;
  border-width: 2px 2px 0 0;
}

.dv-border-box-5__corner.is-bl {
  bottom: 4px;
  left: 4px;
  border-width: 0 0 2px 2px;
}

.dv-border-box-5__corner.is-br {
  right: 4px;
  bottom: 4px;
  border-width: 0 2px 2px 0;
}
</style>
