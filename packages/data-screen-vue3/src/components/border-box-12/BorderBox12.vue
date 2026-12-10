<script setup lang="ts">
import { computed } from 'vue'
import type { BorderBoxProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvBorderBox12' })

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
    '--dv-border-glow': withAlpha(first, 0.6),
    '--dv-border-soft': withAlpha(first, 0.1),
    '--dv-corner-glow': `radial-gradient(circle at center, ${withAlpha(first, 0.45)}, transparent 70%)`,
    backgroundColor: props.backgroundColor,
  }
})
</script>

<template>
  <div class="dv-border-box-12" :style="rootStyle">
    <span class="dv-border-box-12__glow is-tl" aria-hidden="true" />
    <span class="dv-border-box-12__glow is-tr" aria-hidden="true" />
    <span class="dv-border-box-12__glow is-bl" aria-hidden="true" />
    <span class="dv-border-box-12__glow is-br" aria-hidden="true" />
    <span class="dv-border-box-12__notch" aria-hidden="true" />
    <span class="dv-border-box-12__bottom-line" aria-hidden="true" />
    <div class="dv-border-box-12__content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-border-box-12 {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border: 1px solid var(--dv-border-color-2);
  border-radius: 3px;
  background: linear-gradient(180deg, var(--dv-border-soft), transparent 45%);
  box-shadow: inset 0 0 26px rgba(0, 0, 0, 0.35);
}

.dv-border-box-12__glow {
  position: absolute;
  width: 90px;
  height: 90px;
  background: var(--dv-corner-glow);
  opacity: 0.35;
  pointer-events: none;
}

.dv-border-box-12__glow.is-tl {
  top: -30px;
  left: -30px;
}

.dv-border-box-12__glow.is-tr {
  top: -30px;
  right: -30px;
}

.dv-border-box-12__glow.is-bl {
  bottom: -30px;
  left: -30px;
}

.dv-border-box-12__glow.is-br {
  right: -30px;
  bottom: -30px;
}

.dv-border-box-12__notch {
  position: absolute;
  top: -5px;
  left: calc(50% - 5px);
  width: 10px;
  height: 10px;
  background: var(--dv-border-color);
  box-shadow: 0 0 10px var(--dv-border-glow);
  transform: rotate(45deg);
  pointer-events: none;
}

.dv-border-box-12__bottom-line {
  position: absolute;
  bottom: -1px;
  left: 30%;
  width: 40%;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--dv-border-color-2), transparent);
  pointer-events: none;
}

.dv-border-box-12__content {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 14px;
  overflow: hidden;
}
</style>
