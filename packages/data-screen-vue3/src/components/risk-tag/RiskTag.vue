<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { RiskTagProps } from './types'

defineOptions({ name: 'DvRiskTag' })

const props = withDefaults(defineProps<RiskTagProps>(), {
  name: '流动风险',
  level: 'light',
  levelText: '',
  color: '',
})

const color = computed(() => props.color || (props.level === 'heavy' ? '#ff4d5e' : '#ffc857'))

const text = computed(() => props.levelText || (props.level === 'heavy' ? '重度伤害' : '轻度伤害'))

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-risk-color': color.value,
  '--dv-risk-soft': withAlpha(color.value, 0.14),
  '--dv-risk-line': withAlpha(color.value, 0.42),
  '--dv-risk-glow': withAlpha(color.value, 0.35),
}))
</script>

<template>
  <div class="dv-risk-tag" :class="`is-${level}`" :style="rootStyle">
    <span class="dv-risk-tag__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
      </svg>
    </span>
    <span class="dv-risk-tag__body">
      <strong>{{ name }}</strong>
      <span>{{ text }}</span>
    </span>
  </div>
</template>

<style scoped>
.dv-risk-tag {
  display: inline-flex;
  gap: 8px;
  align-items: center;
  box-sizing: border-box;
  min-width: 130px;
  padding: 8px 12px;
  color: #eafcff;
  background:
    linear-gradient(135deg, var(--dv-risk-soft), transparent 62%),
    rgba(4, 12, 24, 0.82);
  border: 1px solid var(--dv-risk-line);
  border-radius: 4px;
  box-shadow: inset 0 0 16px var(--dv-risk-soft);
}

.dv-risk-tag__icon {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  color: var(--dv-risk-color);
  background: var(--dv-risk-soft);
  border: 1px solid var(--dv-risk-line);
  border-radius: 50%;
  box-shadow: 0 0 10px -4px var(--dv-risk-glow);
}

.dv-risk-tag__icon :deep(svg) {
  width: 15px;
  height: 15px;
}

.dv-risk-tag__body {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.dv-risk-tag__body strong {
  font-size: 12px;
  font-weight: 600;
  color: rgba(234, 252, 255, 0.82);
}

.dv-risk-tag__body span {
  font-size: 12px;
  font-weight: 600;
  color: var(--dv-risk-color);
}
</style>
