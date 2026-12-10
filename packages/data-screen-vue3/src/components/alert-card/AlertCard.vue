<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { AlertCardProps } from './types'

defineOptions({ name: 'DvAlertCard' })

const props = withDefaults(defineProps<AlertCardProps>(), {
  status: 'info',
  title: '提示信息',
  description: '',
  time: '',
  closable: false,
})

const emit = defineEmits<{ (event: 'close'): void }>()

const palettes: Record<string, string> = {
  info: '#00c2ff',
  success: '#31e6a8',
  warning: '#ffb347',
  danger: '#ff4d5e',
}

const color = computed(() => palettes[props.status] ?? palettes.info)

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-alert-color': color.value,
  '--dv-alert-soft': withAlpha(color.value, 0.14),
  '--dv-alert-line': withAlpha(color.value, 0.45),
  '--dv-alert-glow': withAlpha(color.value, 0.35),
}))

const icon = computed(() => {
  if (props.status === 'success') return '✓'
  if (props.status === 'danger') return '×'
  if (props.status === 'warning') return '!'
  return 'i'
})
</script>

<template>
  <div class="dv-alert-card" :class="`is-${status}`" :style="rootStyle">
    <span class="dv-alert-card__bar" aria-hidden="true" />
    <span class="dv-alert-card__icon" aria-hidden="true">{{ icon }}</span>

    <div class="dv-alert-card__body">
      <div class="dv-alert-card__head">
        <strong class="dv-alert-card__title">{{ title }}</strong>
        <span v-if="time" class="dv-alert-card__time">{{ time }}</span>
        <button v-if="closable" type="button" class="dv-alert-card__close" aria-label="关闭" @click="emit('close')">×</button>
      </div>

      <p v-if="description" class="dv-alert-card__desc">{{ description }}</p>
      <slot />

      <div v-if="$slots.actions" class="dv-alert-card__actions">
        <slot name="actions" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.dv-alert-card {
  position: relative;
  display: flex;
  gap: 12px;
  box-sizing: border-box;
  padding: 14px 16px 14px 18px;
  overflow: hidden;
  background:
    linear-gradient(135deg, var(--dv-alert-soft), transparent 58%),
    rgba(5, 12, 24, 0.86);
  border: 1px solid var(--dv-alert-line);
  border-radius: 4px;
  box-shadow:
    inset 0 0 22px var(--dv-alert-soft),
    0 0 16px -8px var(--dv-alert-glow);
}

.dv-alert-card__bar {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 3px;
  background: var(--dv-alert-color);
  box-shadow: 0 0 10px var(--dv-alert-glow);
}

.dv-alert-card__icon {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  margin-top: 2px;
  font-size: 15px;
  font-weight: 700;
  color: var(--dv-alert-color);
  background: var(--dv-alert-soft);
  border: 1px solid var(--dv-alert-line);
  border-radius: 50%;
}

.dv-alert-card__body {
  flex: 1;
  min-width: 0;
}

.dv-alert-card__head {
  display: flex;
  gap: 8px;
  align-items: center;
}

.dv-alert-card__title {
  overflow: hidden;
  font-size: 13px;
  font-weight: 600;
  color: #eafcff;
  letter-spacing: 0.06em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-alert-card__time {
  margin-left: auto;
  font-size: 10px;
  color: rgba(216, 243, 255, 0.45);
  white-space: nowrap;
}

.dv-alert-card__close {
  padding: 0 2px;
  font-size: 15px;
  line-height: 1;
  color: var(--dv-alert-color);
  cursor: pointer;
  background: transparent;
  border: none;
}

.dv-alert-card__desc {
  margin: 6px 0 0;
  font-size: 12px;
  line-height: 1.7;
  color: rgba(216, 243, 255, 0.62);
}

.dv-alert-card__actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  margin-top: 10px;
}
</style>
