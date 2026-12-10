<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { GlassButtonProps } from './types'

defineOptions({ name: 'DvGlassButton' })

const props = withDefaults(defineProps<GlassButtonProps>(), {
  text: 'BUTTON',
  variant: 'glass',
  shape: 'slant',
  size: 'md',
  color: '#00c2ff',
  disabled: false,
  block: false,
})

const emit = defineEmits<{ (event: 'click', payload: MouseEvent): void }>()

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-glass-color': props.color,
  '--dv-glass-soft': withAlpha(props.color, 0.18),
  '--dv-glass-line': withAlpha(props.color, 0.65),
  '--dv-glass-glow': withAlpha(props.color, 0.45),
}))

function onClick(event: MouseEvent): void {
  if (props.disabled) return
  emit('click', event)
}
</script>

<template>
  <button
    class="dv-glass-button"
    :class="[`is-${variant}`, `is-${size}`, `is-shape-${shape}`, { 'is-block': block, 'is-disabled': disabled }]"
    :style="rootStyle"
    type="button"
    :disabled="disabled"
    @click="onClick"
  >
    <span class="dv-glass-button__glare" aria-hidden="true" />
    <span class="dv-glass-button__text"><slot>{{ text }}</slot></span>
  </button>
</template>

<style scoped>
.dv-glass-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 170px;
  height: 46px;
  padding: 0 38px;
  overflow: hidden;
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  color: #eafcff;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  cursor: pointer;
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--dv-glass-color) 52%, transparent),
    color-mix(in srgb, var(--dv-glass-color) 18%, #04121f) 62%,
    rgba(3, 14, 28, 0.94)
  );
  border: 1px solid color-mix(in srgb, var(--dv-glass-color) 82%, #ffffff);
  box-shadow:
    0 0 26px -3px var(--dv-glass-glow),
    0 0 10px -4px color-mix(in srgb, var(--dv-glass-color) 55%, transparent),
    inset 0 1px 0 rgba(255, 255, 255, 0.55),
    inset 0 0 16px color-mix(in srgb, var(--dv-glass-color) 22%, transparent),
    inset 0 -12px 20px rgba(0, 0, 0, 0.32);
  clip-path: polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%);
  transition: filter 0.2s ease, transform 0.2s ease;
}

.dv-glass-button.is-sm {
  min-width: 124px;
  height: 34px;
  padding: 0 24px;
  font-size: 12px;
}

.dv-glass-button.is-lg {
  min-width: 210px;
  height: 54px;
  padding: 0 48px;
  font-size: 16px;
}

.dv-glass-button.is-block {
  display: flex;
  width: 100%;
}

.dv-glass-button:hover:not(.is-disabled) {
  filter: brightness(1.18);
  transform: translateY(-1px);
}

.dv-glass-button.is-disabled {
  cursor: not-allowed;
  filter: grayscale(0.7) brightness(0.6);
}

.dv-glass-button__glare {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 46%;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.28), transparent);
  content: '';
  pointer-events: none;
}

.dv-glass-button__text {
  position: relative;
  z-index: 1;
  text-shadow:
    0 0 12px var(--dv-glass-glow),
    0 1px 2px rgba(0, 0, 0, 0.55);
}

.dv-glass-button.is-outline {
  background: rgba(3, 14, 28, 0.5);
  border-color: var(--dv-glass-color);
  box-shadow: inset 0 0 0 1px var(--dv-glass-soft);
}

.dv-glass-button.is-solid {
  color: #04121f;
  background: linear-gradient(90deg, var(--dv-glass-color), rgba(255, 255, 255, 0.85));
  border-color: transparent;
  box-shadow: 0 0 18px -3px var(--dv-glass-glow);
}

.dv-glass-button.is-solid .dv-glass-button__text {
  text-shadow: none;
}

/* 外形 */
.dv-glass-button.is-shape-rect {
  clip-path: none;
  border-radius: 3px;
}

.dv-glass-button.is-shape-capsule {
  clip-path: none;
  border-radius: 999px;
}

.dv-glass-button.is-shape-hex {
  padding-right: 40px;
  padding-left: 40px;
  clip-path: polygon(8% 0, 92% 0, 100% 50%, 92% 100%, 8% 100%, 0 50%);
}

.dv-glass-button.is-shape-arrow {
  padding-right: 42px;
  padding-left: 42px;
  clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%, 14px 50%);
}

.dv-glass-button.is-shape-notch {
  clip-path: polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px);
}

.dv-glass-button.is-shape-bracket {
  clip-path: none;
  border-color: transparent;
  box-shadow: inset 0 0 0 1px var(--dv-glass-line);
}

.dv-glass-button.is-shape-bracket::before,
.dv-glass-button.is-shape-bracket::after {
  position: absolute;
  width: 14px;
  height: 14px;
  border-color: var(--dv-glass-color);
  border-style: solid;
  content: '';
  pointer-events: none;
}

.dv-glass-button.is-shape-bracket::before {
  top: 0;
  left: 0;
  border-width: 2px 0 0 2px;
}

.dv-glass-button.is-shape-bracket::after {
  right: 0;
  bottom: 0;
  border-width: 0 2px 2px 0;
}

.dv-glass-button.is-shape-step {
  clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
}

.dv-glass-button.is-shape-step::before {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 12px;
  height: 12px;
  background: var(--dv-glass-color);
  content: '';
  opacity: 0.3;
  pointer-events: none;
}
</style>
