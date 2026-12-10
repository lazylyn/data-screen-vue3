<script setup lang="ts">
import { computed } from 'vue'
import type { BorderBoxProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'
import { useId } from '../../shared/use-id'

defineOptions({ name: 'DvBorderBox4' })

const props = withDefaults(defineProps<BorderBoxProps>(), {
  color: () => ['#00c2ff', '#00c2ff'],
  backgroundColor: 'transparent',
})

const uid = useId('dv-border-4')
const gradientId = `${uid}-gradient`

const palette = computed(() => {
  const first = props.color[0] ?? '#00c2ff'
  const second = props.color[1] ?? first
  return { first, second }
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-border-color': palette.value.first,
  '--dv-border-color-2': palette.value.second,
  '--dv-border-glow': withAlpha(palette.value.first, 0.45),
  '--dv-border-soft': withAlpha(palette.value.first, 0.12),
  backgroundColor: props.backgroundColor,
}))
</script>

<template>
  <div class="dv-border-box-4" :style="rootStyle">
    <svg class="dv-border-box-4__frame" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <defs>
        <linearGradient :id="gradientId" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" :stop-color="palette.first" />
          <stop offset="50%" :stop-color="palette.second" stop-opacity="0.35" />
          <stop offset="100%" :stop-color="palette.second" />
        </linearGradient>
      </defs>
      <path
        d="M20 1 H80 L99 20 V80 L80 99 H20 L1 80 V20 Z"
        :stroke="`url(#${gradientId})`"
        stroke-width="1.6"
        vector-effect="non-scaling-stroke"
      />
      <path
        d="M20 7 H80 L93 20 V80 L80 93 H20 L7 80 V20 Z"
        :stroke="palette.first"
        stroke-width="1"
        opacity="0.28"
        vector-effect="non-scaling-stroke"
      />
      <path d="M20 1 L13 8 M80 1 L87 8 M99 20 L92 27 M99 80 L92 73 M80 99 L73 92 M20 99 L27 92 M1 80 L8 73 M1 20 L8 27" :stroke="palette.first" stroke-width="1" opacity="0.55" vector-effect="non-scaling-stroke" />
    </svg>
    <div class="dv-border-box-4__content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-border-box-4 {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 50% 50%, var(--dv-border-soft), transparent 70%);
}

.dv-border-box-4__frame {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 0 5px var(--dv-border-glow));
  pointer-events: none;
}

.dv-border-box-4__content {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 16px;
  overflow: hidden;
}
</style>
