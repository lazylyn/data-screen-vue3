<script setup lang="ts">
import { computed } from 'vue'
import type { BorderBoxProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'
import { useId } from '../../shared/use-id'

defineOptions({ name: 'DvBorderBox7' })

const props = withDefaults(defineProps<BorderBoxProps>(), {
  color: () => ['#00c2ff', '#00c2ff'],
  backgroundColor: 'transparent',
})

const uid = useId('dv-border-7')
const gradientId = `${uid}-gradient`

const palette = computed(() => {
  const first = props.color[0] ?? '#00c2ff'
  const second = props.color[1] ?? first
  return { first, second }
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-border-color': palette.value.first,
  '--dv-border-color-2': palette.value.second,
  '--dv-border-glow': withAlpha(palette.value.first, 0.55),
  '--dv-border-soft': withAlpha(palette.value.first, 0.12),
  backgroundColor: props.backgroundColor,
}))
</script>

<template>
  <div class="dv-border-box-7" :style="rootStyle">
    <span class="dv-border-box-7__bar" aria-hidden="true" />
    <svg class="dv-border-box-7__frame" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <defs>
        <linearGradient :id="gradientId" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" :stop-color="palette.first" />
          <stop offset="60%" :stop-color="palette.second" stop-opacity="0.35" />
          <stop offset="100%" :stop-color="palette.second" />
        </linearGradient>
      </defs>
      <path
        d="M26 1 H99 V74 L74 99 H1 V26 Z"
        :stroke="`url(#${gradientId})`"
        stroke-width="1.6"
        vector-effect="non-scaling-stroke"
      />
      <path d="M26 1 L1 26 M74 99 L99 74" :stroke="palette.first" stroke-width="1" opacity="0.7" vector-effect="non-scaling-stroke" />
    </svg>
    <div class="dv-border-box-7__content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-border-box-7 {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 0 0, var(--dv-border-soft), transparent 55%);
}

.dv-border-box-7__bar {
  position: absolute;
  top: -1px;
  left: 18%;
  width: 26%;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--dv-border-color), transparent);
  filter: drop-shadow(0 0 6px var(--dv-border-glow));
  pointer-events: none;
}

.dv-border-box-7__frame {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 0 5px var(--dv-border-glow));
  pointer-events: none;
}

.dv-border-box-7__content {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 16px;
  overflow: hidden;
}
</style>
