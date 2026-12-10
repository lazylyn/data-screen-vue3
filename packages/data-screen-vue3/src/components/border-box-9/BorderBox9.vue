<script setup lang="ts">
import { computed } from 'vue'
import type { BorderBoxProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvBorderBox9' })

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
    '--dv-border-soft': withAlpha(first, 0.14),
    backgroundColor: props.backgroundColor,
  }
})
</script>

<template>
  <div class="dv-border-box-9" :style="rootStyle">
    <span v-for="corner in ['tl', 'tr', 'bl', 'br']" :key="corner" class="dv-border-box-9__corner" :class="`is-${corner}`" aria-hidden="true" />
    <span class="dv-border-box-9__tick is-top" aria-hidden="true" />
    <span class="dv-border-box-9__tick is-bottom" aria-hidden="true" />
    <span class="dv-border-box-9__tick is-left" aria-hidden="true" />
    <span class="dv-border-box-9__tick is-right" aria-hidden="true" />
    <div class="dv-border-box-9__content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-border-box-9 {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border: 1px solid var(--dv-border-soft);
  background: linear-gradient(180deg, var(--dv-border-soft), transparent 40%);
}

.dv-border-box-9::before {
  position: absolute;
  inset: 5px;
  border: 1px dashed var(--dv-border-soft);
  content: '';
  opacity: 0.55;
  pointer-events: none;
}

.dv-border-box-9__corner {
  position: absolute;
  width: 26px;
  height: 26px;
  border-color: var(--dv-border-color);
  border-style: solid;
  filter: drop-shadow(0 0 5px var(--dv-border-glow));
  pointer-events: none;
}

.dv-border-box-9__corner.is-tl {
  top: -1px;
  left: -1px;
  border-width: 2px 0 0 2px;
}

.dv-border-box-9__corner.is-tr {
  top: -1px;
  right: -1px;
  border-width: 2px 2px 0 0;
}

.dv-border-box-9__corner.is-bl {
  bottom: -1px;
  left: -1px;
  border-width: 0 0 2px 2px;
}

.dv-border-box-9__corner.is-br {
  right: -1px;
  bottom: -1px;
  border-width: 0 2px 2px 0;
}

.dv-border-box-9__tick {
  position: absolute;
  background: var(--dv-border-color-2);
  box-shadow: 0 0 6px var(--dv-border-glow);
  pointer-events: none;
}

.dv-border-box-9__tick.is-top,
.dv-border-box-9__tick.is-bottom {
  left: calc(50% - 18px);
  width: 36px;
  height: 2px;
}

.dv-border-box-9__tick.is-top {
  top: -1px;
}

.dv-border-box-9__tick.is-bottom {
  bottom: -1px;
}

.dv-border-box-9__tick.is-left,
.dv-border-box-9__tick.is-right {
  top: calc(50% - 18px);
  width: 2px;
  height: 36px;
}

.dv-border-box-9__tick.is-left {
  left: -1px;
}

.dv-border-box-9__tick.is-right {
  right: -1px;
}

.dv-border-box-9__content {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 14px;
  overflow: hidden;
}
</style>
