<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { EventPopupProps, EventPopupStatus } from './types'

defineOptions({ name: 'DvEventPopup' })

const props = withDefaults(defineProps<EventPopupProps>(), {
  title: '事件处理详情',
  statusType: 'info',
  fields: () => [
    { label: '事发地点', value: '陕西省西安市未央区东华小区' },
    { label: '事件编号', value: '#02165896233' },
    { label: '事发时间', value: '2023年11月3日 09:58' },
    { label: '处理结果', value: '已处理' },
  ],
  closable: true,
})

const emit = defineEmits<{ (event: 'close'): void }>()

const palette: Record<EventPopupStatus, string> = {
  info: '#00c2ff',
  success: '#31e6a8',
  warning: '#ffb347',
  danger: '#ff4d5e',
}

const rootStyle = computed<Record<string, string>>(() => {
  const color = palette[props.statusType]
  return {
    '--dv-event-color': color,
    '--dv-event-soft': withAlpha(color, 0.14),
    '--dv-event-line': withAlpha(color, 0.5),
    '--dv-event-glow': withAlpha(color, 0.35),
  }
})
</script>

<template>
  <div class="dv-event-popup" :style="rootStyle">
    <header class="dv-event-popup__head">
      <span class="dv-event-popup__mark" />
      <h4>{{ title }}</h4>
      <button v-if="closable" type="button" class="dv-event-popup__close" aria-label="关闭" @click="emit('close')">×</button>
    </header>
    <div class="dv-event-popup__body">
      <div v-for="field in fields" :key="field.label" class="dv-event-popup__row">
        <span>{{ field.label }}</span>
        <strong>{{ field.value }}</strong>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dv-event-popup {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 360px;
  overflow: hidden;
  background:
    linear-gradient(180deg, var(--dv-event-soft), transparent 30%),
    rgba(4, 14, 28, 0.96);
  border: 1px solid var(--dv-event-line);
  box-shadow:
    0 0 20px -6px var(--dv-event-glow),
    inset 0 0 20px rgba(0, 0, 0, 0.35);
}

.dv-event-popup::before,
.dv-event-popup::after {
  position: absolute;
  width: 14px;
  height: 14px;
  border-color: var(--dv-event-color);
  border-style: solid;
  content: '';
  pointer-events: none;
}

.dv-event-popup::before {
  top: -1px;
  left: -1px;
  border-width: 2px 0 0 2px;
}

.dv-event-popup::after {
  right: -1px;
  bottom: -1px;
  border-width: 0 2px 2px 0;
}

.dv-event-popup__head {
  display: flex;
  gap: 8px;
  align-items: center;
  height: 38px;
  padding: 0 12px;
  border-bottom: 1px solid var(--dv-event-soft);
}

.dv-event-popup__mark {
  width: 3px;
  height: 14px;
  background: var(--dv-event-color);
  box-shadow: 0 0 6px var(--dv-event-glow);
}

.dv-event-popup__head h4 {
  flex: 1;
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--dv-event-color);
  letter-spacing: 0.08em;
}

.dv-event-popup__close {
  width: 20px;
  height: 20px;
  padding: 0;
  font-size: 15px;
  line-height: 1;
  color: rgba(216, 243, 255, 0.6);
  cursor: pointer;
  background: transparent;
  border: none;
}

.dv-event-popup__close:hover {
  color: var(--dv-event-color);
}

.dv-event-popup__body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 14px 14px;
}

.dv-event-popup__row {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  font-size: 11.5px;
  line-height: 1.6;
}

.dv-event-popup__row span {
  flex: none;
  width: 62px;
  color: rgba(216, 243, 255, 0.45);
}

.dv-event-popup__row strong {
  flex: 1;
  font-weight: 400;
  color: rgba(216, 243, 255, 0.82);
}
</style>
