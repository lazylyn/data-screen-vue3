<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { WarningLevel, WarningPopupProps } from './types'

defineOptions({ name: 'DvWarningPopup' })

const props = withDefaults(defineProps<WarningPopupProps>(), {
  level: 'warning',
  title: '一级设备预警',
  message: 'N3225型号设备发生故障，请立即检修',
  time: '2024/07/23 08:33',
  closable: true,
})

const emit = defineEmits<{ (event: 'close'): void }>()

const palette: Record<WarningLevel, string> = {
  info: '#00c2ff',
  warning: '#ffb347',
  danger: '#ff4d5e',
}

const rootStyle = computed<Record<string, string>>(() => {
  const color = palette[props.level]
  return {
    '--dv-warn-color': color,
    '--dv-warn-soft': withAlpha(color, 0.14),
    '--dv-warn-line': withAlpha(color, 0.45),
    '--dv-warn-glow': withAlpha(color, 0.35),
  }
})

const icon = computed(() => (props.level === 'danger' ? '!' : props.level === 'warning' ? '!' : 'i'))
</script>

<template>
  <div class="dv-warning-popup" :style="rootStyle">
    <header class="dv-warning-popup__head">
      <span class="dv-warning-popup__icon">{{ icon }}</span>
      <h4>{{ title }}</h4>
      <span class="dv-warning-popup__time">{{ time }}</span>
      <button v-if="closable" type="button" class="dv-warning-popup__close" aria-label="关闭" @click="emit('close')">×</button>
    </header>
    <div class="dv-warning-popup__body">{{ message }}</div>
  </div>
</template>

<style scoped>
.dv-warning-popup {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 340px;
  padding-bottom: 10px;
  overflow: hidden;
  background:
    linear-gradient(90deg, var(--dv-warn-soft), transparent 50%),
    rgba(4, 14, 28, 0.96);
  border: 1px solid var(--dv-warn-line);
  border-left-width: 3px;
  box-shadow:
    0 0 18px -6px var(--dv-warn-glow),
    inset 0 0 18px rgba(0, 0, 0, 0.3);
}

.dv-warning-popup__head {
  display: flex;
  gap: 8px;
  align-items: center;
  height: 40px;
  padding: 0 10px;
}

.dv-warning-popup__icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  font-size: 12px;
  font-weight: 700;
  color: #04121f;
  background: var(--dv-warn-color);
  border-radius: 50%;
  box-shadow: 0 0 10px var(--dv-warn-glow);
}

.dv-warning-popup__head h4 {
  flex: 1;
  margin: 0;
  overflow: hidden;
  font-size: 13px;
  font-weight: 600;
  color: var(--dv-warn-color);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-warning-popup__time {
  font-size: 10px;
  color: rgba(216, 243, 255, 0.45);
  white-space: nowrap;
}

.dv-warning-popup__close {
  width: 18px;
  height: 18px;
  padding: 0;
  font-size: 14px;
  line-height: 1;
  color: rgba(216, 243, 255, 0.5);
  cursor: pointer;
  background: transparent;
  border: none;
}

.dv-warning-popup__body {
  padding: 0 12px 10px;
  font-size: 12px;
  line-height: 1.7;
  color: rgba(216, 243, 255, 0.72);
}
</style>
