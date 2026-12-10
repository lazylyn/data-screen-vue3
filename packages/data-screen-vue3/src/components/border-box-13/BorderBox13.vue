<script setup lang="ts">
import { computed } from 'vue'
import type { BorderBoxProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvBorderBox13' })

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
    '--dv-border-glow': withAlpha(first, 0.45),
    '--dv-bg': props.backgroundColor,
    '--dv-card-gradient': `linear-gradient(135deg, ${withAlpha(first, 0.9)}, transparent 45%, ${withAlpha(second, 0.9)})`,
  }
})
</script>

<template>
  <div class="dv-border-box-13" :style="rootStyle">
    <span class="dv-border-box-13__dot is-tl" aria-hidden="true" />
    <span class="dv-border-box-13__dot is-tr" aria-hidden="true" />
    <span class="dv-border-box-13__dot is-bl" aria-hidden="true" />
    <span class="dv-border-box-13__dot is-br" aria-hidden="true" />
    <div class="dv-border-box-13__content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-border-box-13 {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border-radius: 12px;
  background: var(--dv-bg);
  box-shadow:
    0 0 18px var(--dv-border-glow),
    inset 0 0 18px rgba(0, 0, 0, 0.25);
}

.dv-border-box-13::before {
  position: absolute;
  inset: 0;
  padding: 2px;
  border-radius: inherit;
  background: var(--dv-card-gradient);
  content: '';
  pointer-events: none;
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: exclude;
}

.dv-border-box-13__dot {
  position: absolute;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dv-border-color);
  box-shadow: 0 0 8px var(--dv-border-glow);
  pointer-events: none;
}

.dv-border-box-13__dot.is-tl {
  top: -4px;
  left: 18px;
}

.dv-border-box-13__dot.is-tr {
  top: -4px;
  right: 18px;
}

.dv-border-box-13__dot.is-bl {
  bottom: -4px;
  left: 18px;
}

.dv-border-box-13__dot.is-br {
  right: 18px;
  bottom: -4px;
}

.dv-border-box-13__content {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 14px 16px;
  overflow: hidden;
}
</style>
