<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { EnergyPopupProps } from './types'

defineOptions({ name: 'DvEnergyPopup' })

const props = withDefaults(defineProps<EnergyPopupProps>(), {
  label: '用户节电数据',
  value: '19.88',
  unit: '万元',
  trend: '',
  color: '#00c2ff',
  closable: true,
})

const emit = defineEmits<{ (event: 'close'): void }>()

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-energy-color': props.color,
  '--dv-energy-soft': withAlpha(props.color, 0.14),
  '--dv-energy-line': withAlpha(props.color, 0.45),
  '--dv-energy-glow': withAlpha(props.color, 0.35),
}))
</script>

<template>
  <div class="dv-energy-popup" :style="rootStyle">
    <header class="dv-energy-popup__head">
      <span class="dv-energy-popup__mark" />
      <span class="dv-energy-popup__label">{{ label }}</span>
      <button v-if="closable" type="button" class="dv-energy-popup__close" aria-label="关闭" @click="emit('close')">×</button>
    </header>

    <div class="dv-energy-popup__value">
      <strong>{{ value }}</strong>
      <em>{{ unit }}</em>
    </div>

    <span v-if="trend" class="dv-energy-popup__trend">{{ trend }}</span>
    <slot />
  </div>
</template>

<style scoped>
.dv-energy-popup {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 260px;
  padding: 10px 14px 12px;
  overflow: hidden;
  background:
    linear-gradient(135deg, var(--dv-energy-soft), transparent 60%),
    rgba(4, 14, 28, 0.94);
  border: 1px solid var(--dv-energy-line);
  box-shadow:
    0 0 18px -6px var(--dv-energy-glow),
    inset 0 0 18px rgba(0, 0, 0, 0.3);
}

.dv-energy-popup::after {
  position: absolute;
  top: 0;
  right: 10%;
  left: 10%;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--dv-energy-color), transparent);
  content: '';
}

.dv-energy-popup__head {
  display: flex;
  gap: 6px;
  align-items: center;
}

.dv-energy-popup__mark {
  width: 3px;
  height: 12px;
  background: var(--dv-energy-color);
  box-shadow: 0 0 6px var(--dv-energy-glow);
}

.dv-energy-popup__label {
  flex: 1;
  font-size: 11px;
  color: rgba(216, 243, 255, 0.6);
  letter-spacing: 0.06em;
}

.dv-energy-popup__close {
  width: 16px;
  height: 16px;
  padding: 0;
  font-size: 13px;
  line-height: 1;
  color: rgba(216, 243, 255, 0.4);
  cursor: pointer;
  background: transparent;
  border: none;
}

.dv-energy-popup__value {
  display: flex;
  gap: 4px;
  align-items: baseline;
  margin-top: 6px;
}

.dv-energy-popup__value strong {
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 26px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--dv-energy-color);
  text-shadow: 0 0 12px var(--dv-energy-glow);
}

.dv-energy-popup__value em {
  font-size: 10px;
  font-style: normal;
  color: rgba(216, 243, 255, 0.5);
}

.dv-energy-popup__trend {
  font-size: 10px;
  color: #31e6a8;
}
</style>
