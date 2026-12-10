<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha, parseColor } from '../../shared/color'
import type { LabelProps } from './types'

defineOptions({ name: 'DvLabel' })

const props = withDefaults(defineProps<LabelProps>(), {
  text: '标签',
  color: '#00c2ff',
  size: 'md',
  tail: true,
})

const rootStyle = computed<Record<string, string>>(() => {
  const rgba = parseColor(props.color)
  const brightness = rgba ? (rgba.r * 299 + rgba.g * 587 + rgba.b * 114) / 1000 : 0
  return {
    '--dv-label-color': props.color,
    '--dv-label-soft': withAlpha(props.color, 0.3),
    '--dv-label-glow': withAlpha(props.color, 0.45),
    '--dv-label-text': brightness > 168 ? '#04121f' : '#ffffff',
  }
})
</script>

<template>
  <span class="dv-label" :class="[`is-${size}`, { 'has-tail': tail }]" :style="rootStyle">
    <span class="dv-label__text">{{ text }}</span>
  </span>
</template>

<style scoped>
.dv-label {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  height: 26px;
  padding: 0 24px 0 18px;
  overflow: hidden;
  font-size: 12px;
  font-weight: 600;
  color: var(--dv-label-text);
  letter-spacing: 0.06em;
  white-space: nowrap;
  background: var(--dv-label-color);
  border-radius: 3px 0 0 3px;
  box-shadow: 0 0 12px -3px var(--dv-label-glow);
  clip-path: polygon(0 0, 100% 0, calc(100% - 10px) 100%, 0 100%);
}

.dv-label.is-sm {
  height: 22px;
  padding: 0 20px 0 10px;
  font-size: 10px;
}

.dv-label:not(.has-tail) {
  padding-right: 14px;
  border-radius: 3px;
  clip-path: none;
}

.dv-label__text {
  position: relative;
  z-index: 1;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
