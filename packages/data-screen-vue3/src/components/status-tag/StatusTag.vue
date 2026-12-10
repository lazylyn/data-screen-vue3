<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { StatusTagProps, StatusTagType } from './types'

defineOptions({ name: 'DvStatusTag' })

const props = withDefaults(defineProps<StatusTagProps>(), {
  type: 'normal',
  label: '',
  dot: true,
  size: 'md',
})

const labels: Record<StatusTagType, string> = {
  normal: '正常',
  offline: '离线',
  warning: '预警',
  alarm: '报警',
  info: '信息',
}

const colors: Record<StatusTagType, string> = {
  normal: '#31e6a8',
  offline: '#8fa2b8',
  warning: '#ffc857',
  alarm: '#ff4d5e',
  info: '#00c2ff',
}

const color = computed(() => colors[props.type])

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-status-color': color.value,
  '--dv-status-soft': withAlpha(color.value, 0.14),
  '--dv-status-line': withAlpha(color.value, 0.45),
}))
</script>

<template>
  <span class="dv-status-tag" :class="[`is-${type}`, `is-${size}`]" :style="rootStyle">
    <span v-if="dot" class="dv-status-tag__dot" aria-hidden="true" />
    <slot>{{ label || labels[type] }}</slot>
  </span>
</template>

<style scoped>
.dv-status-tag {
  display: inline-flex;
  gap: 5px;
  align-items: center;
  padding: 3px 10px;
  font-size: 11px;
  line-height: 1.4;
  color: var(--dv-status-color);
  letter-spacing: 0.06em;
  white-space: nowrap;
  background: var(--dv-status-soft);
  border: 1px solid var(--dv-status-line);
  border-radius: 3px;
}

.dv-status-tag.is-sm {
  padding: 1px 7px;
  font-size: 10px;
}

.dv-status-tag__dot {
  width: 5px;
  height: 5px;
  background: var(--dv-status-color);
  border-radius: 50%;
  box-shadow: 0 0 6px var(--dv-status-color);
}

.dv-status-tag.is-alarm {
  box-shadow: 0 0 10px -2px var(--dv-status-color);
}
</style>
