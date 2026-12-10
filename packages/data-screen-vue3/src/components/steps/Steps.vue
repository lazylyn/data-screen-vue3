<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { StepsProps } from './types'

defineOptions({ name: 'DvSteps' })

const props = withDefaults(defineProps<StepsProps>(), {
  steps: () => [],
  active: 0,
  direction: 'horizontal',
  color: '#00c2ff',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-step-color': props.color,
  '--dv-step-soft': withAlpha(props.color, 0.14),
  '--dv-step-line': withAlpha(props.color, 0.4),
  '--dv-step-glow': withAlpha(props.color, 0.35),
}))

function stateOf(index: number): 'done' | 'active' | 'wait' {
  if (index < props.active) return 'done'
  if (index === props.active) return 'active'
  return 'wait'
}
</script>

<template>
  <div class="dv-steps" :class="`is-${direction}`" :style="rootStyle">
    <div
      v-for="(step, index) in steps"
      :key="step.title"
      class="dv-steps__item"
      :class="`is-${stateOf(index)}`"
    >
      <span class="dv-steps__index">{{ stateOf(index) === 'done' ? '✓' : index + 1 }}</span>

      <span class="dv-steps__body">
        <strong>{{ step.title }}</strong>
        <span v-if="step.description">{{ step.description }}</span>
      </span>

      <span v-if="index < steps.length - 1" class="dv-steps__line" aria-hidden="true" />
    </div>
  </div>
</template>

<style scoped>
.dv-steps {
  display: flex;
  gap: 0;
  box-sizing: border-box;
  width: 100%;
}

.dv-steps.is-vertical {
  flex-direction: column;
  gap: 14px;
}

.dv-steps__item {
  position: relative;
  display: flex;
  flex: 1;
  gap: 8px;
  align-items: flex-start;
  min-width: 0;
}

.dv-steps.is-vertical .dv-steps__item {
  flex: none;
}

.dv-steps__index {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  font-size: 11px;
  font-weight: 700;
  color: rgba(216, 243, 255, 0.5);
  background: rgba(4, 14, 28, 0.9);
  border: 1px solid var(--dv-step-line);
  border-radius: 50%;
}

.dv-steps__item.is-active .dv-steps__index {
  color: #04121f;
  background: var(--dv-step-color);
  border-color: var(--dv-step-color);
  box-shadow: 0 0 12px var(--dv-step-glow);
}

.dv-steps__item.is-done .dv-steps__index {
  color: var(--dv-step-color);
  background: var(--dv-step-soft);
  border-color: var(--dv-step-line);
}

.dv-steps__body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding-top: 2px;
}

.dv-steps__body strong {
  overflow: hidden;
  font-size: 12px;
  font-weight: 600;
  color: rgba(216, 243, 255, 0.55);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-steps__item.is-active .dv-steps__body strong,
.dv-steps__item.is-done .dv-steps__body strong {
  color: #eafcff;
}

.dv-steps__body span {
  overflow: hidden;
  font-size: 10px;
  color: rgba(216, 243, 255, 0.4);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-steps__line {
  position: absolute;
  top: 12px;
  right: 0;
  left: 34px;
  height: 1px;
  background: var(--dv-step-line);
  opacity: 0.5;
}

.dv-steps.is-vertical .dv-steps__line {
  top: 28px;
  right: auto;
  bottom: -14px;
  left: 11px;
  width: 1px;
  height: auto;
}
</style>
