<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { BadgeProps, BadgeType } from './types'

defineOptions({ name: 'DvBadge' })

const props = withDefaults(defineProps<BadgeProps>(), {
  text: '正常',
  type: 'normal',
  size: 'md',
  dot: true,
  color: '',
})

const palette: Record<BadgeType, string> = {
  normal: '#00c2ff',
  success: '#31e6a8',
  warning: '#ffc857',
  danger: '#ff4d5e',
  info: '#a78bfa',
}

const badgeColor = computed(() => props.color || palette[props.type])

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-badge-color': badgeColor.value,
  '--dv-badge-soft': withAlpha(badgeColor.value, 0.14),
  '--dv-badge-line': withAlpha(badgeColor.value, 0.45),
  '--dv-badge-glow': withAlpha(badgeColor.value, 0.35),
}))
</script>

<template>
  <span class="dv-badge" :class="[`is-${type}`, `is-${size}`]" :style="rootStyle">
    <span v-if="dot" class="dv-badge__dot" aria-hidden="true" />
    <span class="dv-badge__text">
      <slot>{{ text }}</slot>
    </span>
  </span>
</template>

<style scoped>
.dv-badge {
  display: inline-flex;
  gap: 5px;
  align-items: center;
  box-sizing: border-box;
  padding: 3px 10px;
  font-size: 12px;
  line-height: 1.4;
  color: var(--dv-badge-color);
  white-space: nowrap;
  background: var(--dv-badge-soft);
  border: 1px solid var(--dv-badge-line);
  border-radius: 999px;
  box-shadow: 0 0 10px -4px var(--dv-badge-glow);
}

.dv-badge.is-sm {
  padding: 1px 8px;
  font-size: 10px;
}

.dv-badge__dot {
  flex: none;
  width: 5px;
  height: 5px;
  background: var(--dv-badge-color);
  border-radius: 50%;
  box-shadow: 0 0 6px var(--dv-badge-color);
}

.dv-badge.is-danger {
  animation: dv-badge-blink 1.8s ease-in-out infinite;
}

@keyframes dv-badge-blink {
  0%,
  100% {
    opacity: 0.82;
  }
  50% {
    opacity: 1;
  }
}
</style>
