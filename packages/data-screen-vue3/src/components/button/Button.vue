<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { ButtonProps, ButtonVariant } from './types'

defineOptions({ name: 'DvButton' })

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  block: false,
  ripple: true,
  type: 'button',
})

const emit = defineEmits<{
  (event: 'click', payload: MouseEvent): void
}>()

const palettes: Record<ButtonVariant, { color: string; glow: string }> = {
  primary: { color: '#00f7ff', glow: 'rgba(0, 247, 255, 0.55)' },
  secondary: { color: '#ff2e93', glow: 'rgba(255, 46, 147, 0.55)' },
  success: { color: '#3dff6e', glow: 'rgba(61, 255, 110, 0.5)' },
  error: { color: '#ff3b3b', glow: 'rgba(255, 59, 59, 0.5)' },
  default: { color: '#d8f7ff', glow: 'rgba(216, 247, 255, 0.35)' },
}

const palette = computed(() => palettes[props.variant])

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-btn-color': palette.value.color,
  '--dv-btn-glow': palette.value.glow,
  '--dv-btn-soft': withAlpha(palette.value.color, 0.16),
  '--dv-btn-line': withAlpha(palette.value.color, 0.65),
}))

function onClick(event: MouseEvent): void {
  if (props.disabled) {
    event.preventDefault()
    return
  }
  emit('click', event)
}
</script>

<template>
  <button
    class="dv-button"
    :class="[`is-${variant}`, `is-${size}`, { 'is-block': block, 'is-disabled': disabled }]"
    :style="rootStyle"
    :type="type"
    :disabled="disabled"
    @click="onClick"
  >
    <span class="dv-button__glow" aria-hidden="true" />
    <span v-if="ripple" class="dv-button__ripple" aria-hidden="true" />
    <span class="dv-button__content">
      <span v-if="$slots.icon" class="dv-button__icon"><slot name="icon" /></span>
      <span v-if="$slots.default" class="dv-button__text"><slot /></span>
    </span>
  </button>
</template>

<style scoped>
.dv-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 136px;
  padding: 12px 28px;
  overflow: hidden;
  font-family: inherit;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.25;
  letter-spacing: 0.1em;
  color: var(--dv-btn-color);
  text-transform: uppercase;
  cursor: pointer;
  background: var(--dv-btn-color);
  border: none;
  border-radius: 4px 0;
  clip-path: polygon(calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px), 0 0);
  transition: transform 0.2s ease, filter 0.2s ease;
}

.dv-button.is-sm {
  min-width: 104px;
  padding: 8px 18px;
  font-size: 13px;
}

.dv-button.is-lg {
  min-width: 168px;
  padding: 15px 36px;
  font-size: 18px;
}

.dv-button.is-block {
  display: flex;
  width: 100%;
}

.dv-button:hover:not(.is-disabled) {
  filter: brightness(1.08);
  transform: translateY(-1px);
}

.dv-button:active:not(.is-disabled) {
  transform: translateY(0) scale(0.985);
}

.dv-button.is-disabled {
  cursor: not-allowed;
  filter: grayscale(0.7) brightness(0.7);
}

.dv-button__glow {
  position: absolute;
  inset: 1px;
  z-index: 0;
  background:
    linear-gradient(180deg, rgba(10, 22, 36, 0.96), rgba(4, 9, 18, 0.98)),
    var(--dv-btn-soft);
  border-radius: 3px 0;
  box-shadow: inset 0 0 22px -8px var(--dv-btn-glow);
  clip-path: polygon(calc(100% - 7px) 0, 100% 7px, 100% 100%, 7px 100%, 0 calc(100% - 7px), 0 0);
  transition: box-shadow 0.25s ease;
}

.dv-button:hover:not(.is-disabled) .dv-button__glow {
  box-shadow:
    inset 0 0 26px -6px var(--dv-btn-glow),
    0 0 18px -6px var(--dv-btn-glow);
}

.dv-button__ripple {
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow: hidden;
  pointer-events: none;
}

.dv-button__ripple::after {
  position: absolute;
  top: 0;
  bottom: 0;
  left: -200%;
  width: 200%;
  content: '';
  background-image: linear-gradient(90deg, transparent, var(--dv-btn-soft), transparent);
  opacity: 0;
  transform: skewX(-20deg);
  transition: left 0.9s ease, opacity 0.3s ease;
}

.dv-button:hover:not(.is-disabled) .dv-button__ripple::after {
  left: 160%;
  opacity: 0.9;
}

.dv-button__content {
  position: relative;
  z-index: 2;
  display: inline-flex;
  gap: 6px;
  align-items: center;
  justify-content: center;
}

.dv-button__icon {
  display: inline-flex;
  align-items: center;
  font-size: 1.05em;
}

.dv-button__text {
  white-space: nowrap;
}
</style>
