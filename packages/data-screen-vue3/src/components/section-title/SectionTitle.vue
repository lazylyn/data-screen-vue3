<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { SectionTitleProps } from './types'

defineOptions({ name: 'DvSectionTitle' })

const props = withDefaults(defineProps<SectionTitleProps>(), {
  title: '核心指标',
  subtitle: 'CORE METRICS',
  index: '',
  color: '#00c2ff',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-section-color': props.color,
  '--dv-section-soft': withAlpha(props.color, 0.14),
  '--dv-section-line': withAlpha(props.color, 0.4),
  '--dv-section-glow': withAlpha(props.color, 0.35),
}))
</script>

<template>
  <div class="dv-section-title" :style="rootStyle">
    <span v-if="index" class="dv-section-title__index">{{ index }}</span>
    <span class="dv-section-title__mark" aria-hidden="true" />

    <div class="dv-section-title__text">
      <strong>{{ title }}</strong>
      <em v-if="subtitle">{{ subtitle }}</em>
    </div>

    <span class="dv-section-title__line" aria-hidden="true" />

    <div v-if="$slots.default" class="dv-section-title__extra">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-section-title {
  display: flex;
  gap: 8px;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  height: 30px;
  color: #eafcff;
}

.dv-section-title__index {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  min-width: 30px;
  height: 20px;
  padding: 0 6px;
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 12px;
  font-weight: 700;
  color: #04121f;
  background: linear-gradient(135deg, var(--dv-section-color), #7cf5ff);
  border-radius: 3px;
  box-shadow: 0 0 10px -3px var(--dv-section-glow);
}

.dv-section-title__mark {
  flex: none;
  width: 3px;
  height: 14px;
  background: var(--dv-section-color);
  border-radius: 2px;
  box-shadow: 0 0 8px var(--dv-section-glow);
}

.dv-section-title__text {
  display: flex;
  flex: none;
  gap: 8px;
  align-items: baseline;
  min-width: 0;
}

.dv-section-title__text strong {
  overflow: hidden;
  font-size: 15px;
  font-weight: 600;
  color: #eafcff;
  letter-spacing: 0.08em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-section-title__text em {
  font-size: 9px;
  font-style: normal;
  color: rgba(124, 245, 255, 0.4);
  letter-spacing: 0.14em;
  white-space: nowrap;
}

.dv-section-title__line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, var(--dv-section-line), transparent);
  opacity: 0.7;
}

.dv-section-title__extra {
  flex: none;
  font-size: 11px;
  color: rgba(216, 243, 255, 0.55);
}
</style>
