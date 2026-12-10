<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { ResultProps } from './types'

defineOptions({ name: 'DvResult' })

const props = withDefaults(defineProps<ResultProps>(), {
  status: 'success',
  title: '操作成功',
  description: '',
})

const palettes: Record<string, string> = {
  success: '#31e6a8',
  error: '#ff4d5e',
  warning: '#ffc857',
  info: '#00c2ff',
}

const color = computed(() => palettes[props.status] ?? palettes.info)

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-result-color': color.value,
  '--dv-result-soft': withAlpha(color.value, 0.14),
  '--dv-result-line': withAlpha(color.value, 0.4),
  '--dv-result-glow': withAlpha(color.value, 0.35),
}))

const icon = computed(() => {
  if (props.status === 'error') return '×'
  if (props.status === 'warning') return '!'
  if (props.status === 'info') return 'i'
  return '✓'
})
</script>

<template>
  <div class="dv-result" :class="`is-${status}`" :style="rootStyle">
    <span class="dv-result__icon" aria-hidden="true">{{ icon }}</span>
    <strong class="dv-result__title">{{ title }}</strong>
    <p v-if="description" class="dv-result__desc">{{ description }}</p>
    <div v-if="$slots.default" class="dv-result__actions">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-result {
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: center;
  padding: 10px 4px;
  text-align: center;
}

.dv-result__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  font-size: 22px;
  font-weight: 700;
  color: var(--dv-result-color);
  background: var(--dv-result-soft);
  border: 1px solid var(--dv-result-line);
  border-radius: 50%;
  box-shadow: 0 0 18px -4px var(--dv-result-glow);
}

.dv-result__title {
  font-size: 16px;
  font-weight: 600;
  color: var(--dv-result-color);
  letter-spacing: 0.08em;
}

.dv-result__desc {
  max-width: 360px;
  margin: 0;
  font-size: 12px;
  line-height: 1.7;
  color: rgba(216, 243, 255, 0.55);
}

.dv-result__actions {
  display: flex;
  gap: 8px;
  margin-top: 6px;
}
</style>
