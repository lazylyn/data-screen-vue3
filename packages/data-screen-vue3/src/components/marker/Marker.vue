<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { MarkerProps, MarkerType } from './types'

defineOptions({ name: 'DvMarker' })

const props = withDefaults(defineProps<MarkerProps>(), {
  type: 'normal',
  shape: 'pin',
  value: undefined,
  label: '',
  icon: '',
  color: '',
  size: 30,
  pulse: true,
})

const palette: Record<MarkerType, string> = {
  normal: '#00c2ff',
  success: '#31e6a8',
  warning: '#ffc857',
  danger: '#ff4d5e',
  info: '#a78bfa',
}

const markerColor = computed(() => props.color || palette[props.type])

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-marker-color': markerColor.value,
  '--dv-marker-soft': withAlpha(markerColor.value, 0.22),
  '--dv-marker-glow': withAlpha(markerColor.value, 0.55),
  '--dv-marker-size': `${Math.max(18, props.size)}px`,
}))
</script>

<template>
  <div class="dv-marker" :class="[`is-${shape}`, `is-${type}`]" :style="rootStyle">
    <span v-if="value !== undefined" class="dv-marker__value">{{ value }}</span>

    <div class="dv-marker__stage">
      <span v-if="pulse" class="dv-marker__pulse" aria-hidden="true" />
      <span class="dv-marker__body">
        <span v-if="icon || shape === 'plate' || shape === 'label'" class="dv-marker__glyph">
          {{ icon || label || value }}
        </span>
        <slot />
      </span>
    </div>

    <span v-if="label" class="dv-marker__label">{{ label }}</span>
  </div>
</template>

<style scoped>
.dv-marker {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  gap: 6px;
  align-items: center;
  justify-content: flex-end;
  box-sizing: border-box;
  padding-top: 16px;
  user-select: none;
}

.dv-marker__value {
  position: absolute;
  top: 0;
  left: 50%;
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 11px;
  font-weight: 700;
  color: var(--dv-marker-color);
  font-variant-numeric: tabular-nums;
  text-shadow: 0 0 8px var(--dv-marker-glow);
  white-space: nowrap;
  transform: translateX(-50%);
}

.dv-marker__stage {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  width: var(--dv-marker-size);
  height: calc(var(--dv-marker-size) * 1.1);
}

.dv-marker__pulse {
  position: absolute;
  bottom: -2px;
  left: 50%;
  width: calc(var(--dv-marker-size) * 0.9);
  height: calc(var(--dv-marker-size) * 0.3);
  border: 1px solid var(--dv-marker-color);
  border-radius: 50%;
  opacity: 0;
  transform: translateX(-50%);
  animation: dv-marker-pulse 2.2s ease-out infinite;
}

.dv-marker__body {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: calc(var(--dv-marker-size) * 0.62);
  height: calc(var(--dv-marker-size) * 0.62);
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: calc(var(--dv-marker-size) * 0.36);
  font-weight: 700;
  color: #04121f;
  background: var(--dv-marker-color);
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow:
    0 0 14px var(--dv-marker-glow),
    inset 0 0 8px rgba(255, 255, 255, 0.28);
}

.dv-marker__glyph {
  max-width: 100%;
  padding: 0 4px;
  overflow: hidden;
  line-height: 1;
  text-overflow: ellipsis;
  white-space: nowrap;
  transform: translateY(-1px);
}

.dv-marker__label {
  max-width: 120px;
  overflow: hidden;
  font-size: 10px;
  color: rgba(216, 243, 255, 0.78);
  text-align: center;
  text-overflow: ellipsis;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
  white-space: nowrap;
}

/* pin */
.dv-marker.is-pin .dv-marker__body {
  border-radius: 50% 50% 50% 0;
  transform: rotate(-45deg);
}

.dv-marker.is-pin .dv-marker__body > * {
  transform: rotate(45deg);
}

/* diamond */
.dv-marker.is-diamond .dv-marker__body {
  width: calc(var(--dv-marker-size) * 0.52);
  height: calc(var(--dv-marker-size) * 0.52);
  border-radius: 3px;
  transform: rotate(45deg);
}

/* bar */
.dv-marker.is-bar .dv-marker__body {
  width: 6px;
  height: calc(var(--dv-marker-size) * 0.8);
  border-radius: 3px;
}

/* dot */
.dv-marker.is-dot .dv-marker__body {
  width: calc(var(--dv-marker-size) * 0.38);
  height: calc(var(--dv-marker-size) * 0.38);
  border-radius: 50%;
}

/* cube */
.dv-marker.is-cube .dv-marker__body {
  width: calc(var(--dv-marker-size) * 0.58);
  height: calc(var(--dv-marker-size) * 0.58);
  border-radius: 2px;
}

.dv-marker.is-cube .dv-marker__body::before {
  position: absolute;
  top: -26%;
  left: 12%;
  width: 76%;
  height: 30%;
  content: '';
  background: var(--dv-marker-soft);
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
}

/* cylinder */
.dv-marker.is-cylinder .dv-marker__body {
  width: calc(var(--dv-marker-size) * 0.55);
  height: calc(var(--dv-marker-size) * 0.7);
  border-radius: 50% / 16%;
}

/* cone */
.dv-marker.is-cone .dv-marker__body {
  width: calc(var(--dv-marker-size) * 0.62);
  height: calc(var(--dv-marker-size) * 0.72);
  background: linear-gradient(180deg, var(--dv-marker-color), var(--dv-marker-soft));
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
  border: none;
  box-shadow: 0 0 14px var(--dv-marker-glow);
}

/* chevron */
.dv-marker.is-chevron .dv-marker__body {
  width: calc(var(--dv-marker-size) * 0.58);
  height: calc(var(--dv-marker-size) * 0.52);
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  border: none;
}

/* ring */
.dv-marker.is-ring .dv-marker__body {
  width: calc(var(--dv-marker-size) * 0.52);
  height: calc(var(--dv-marker-size) * 0.52);
  background: transparent;
  border: calc(var(--dv-marker-size) * 0.12) solid var(--dv-marker-color);
  border-radius: 50%;
  box-shadow: 0 0 14px var(--dv-marker-glow);
}

/* triangle */
.dv-marker.is-triangle .dv-marker__body {
  width: calc(var(--dv-marker-size) * 0.66);
  height: calc(var(--dv-marker-size) * 0.6);
  background: linear-gradient(180deg, var(--dv-marker-soft), var(--dv-marker-color));
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
  border: none;
}

/* plate */
.dv-marker.is-plate .dv-marker__body {
  width: auto;
  min-width: calc(var(--dv-marker-size) * 2.6);
  height: calc(var(--dv-marker-size) * 0.72);
  padding: 0 8px;
  font-size: 11px;
  color: #eafcff;
  background: rgba(4, 16, 32, 0.92);
  border: 1px solid var(--dv-marker-color);
  border-radius: 3px;
  box-shadow: 0 0 12px -2px var(--dv-marker-glow);
}

/* square */
.dv-marker.is-square .dv-marker__body {
  width: calc(var(--dv-marker-size) * 0.5);
  height: calc(var(--dv-marker-size) * 0.5);
  border-radius: 3px;
}

/* user */
.dv-marker.is-user .dv-marker__body {
  width: calc(var(--dv-marker-size) * 0.55);
  height: calc(var(--dv-marker-size) * 0.55);
  background: var(--dv-marker-soft);
  border: 1px solid var(--dv-marker-color);
  border-radius: 50%;
}

.dv-marker.is-user .dv-marker__body::before {
  position: absolute;
  top: 20%;
  width: 26%;
  height: 26%;
  content: '';
  background: var(--dv-marker-color);
  border-radius: 50%;
}

.dv-marker.is-user .dv-marker__body::after {
  position: absolute;
  bottom: 16%;
  width: 50%;
  height: 26%;
  content: '';
  background: var(--dv-marker-color);
  border-radius: 50% 50% 20% 20%;
}

/* building */
.dv-marker.is-building .dv-marker__body {
  width: calc(var(--dv-marker-size) * 0.34);
  height: calc(var(--dv-marker-size) * 0.78);
  background:
    repeating-linear-gradient(180deg, var(--dv-marker-color) 0 3px, transparent 3px 7px),
    rgba(4, 16, 32, 0.9);
  border: 1px solid var(--dv-marker-color);
  border-radius: 2px 2px 0 0;
  box-shadow: 0 0 12px -2px var(--dv-marker-glow);
}

/* parking */
.dv-marker.is-parking .dv-marker__body {
  width: calc(var(--dv-marker-size) * 0.5);
  height: calc(var(--dv-marker-size) * 0.5);
  color: #04121f;
  border-radius: 50%;
}

.dv-marker.is-parking .dv-marker__body::before {
  font-size: calc(var(--dv-marker-size) * 0.34);
  font-weight: 800;
  content: 'P';
}

/* arrow */
.dv-marker.is-arrow .dv-marker__body {
  width: calc(var(--dv-marker-size) * 0.5);
  height: calc(var(--dv-marker-size) * 0.66);
  background: linear-gradient(180deg, var(--dv-marker-color), var(--dv-marker-soft));
  clip-path: polygon(0 0, 100% 0, 100% 55%, 50% 100%, 0 55%);
  border: none;
}

/* beacon */
.dv-marker.is-beacon .dv-marker__body {
  width: 4px;
  height: calc(var(--dv-marker-size) * 0.9);
  background: linear-gradient(180deg, transparent, var(--dv-marker-color));
  border: none;
  border-radius: 2px;
  box-shadow: 0 0 14px var(--dv-marker-glow);
}

.dv-marker.is-beacon .dv-marker__body::after {
  position: absolute;
  bottom: -3px;
  left: 50%;
  width: calc(var(--dv-marker-size) * 0.34);
  height: calc(var(--dv-marker-size) * 0.12);
  content: '';
  background: var(--dv-marker-color);
  border-radius: 50%;
  transform: translateX(-50%);
}

/* label */
.dv-marker.is-label .dv-marker__body {
  width: auto;
  min-width: calc(var(--dv-marker-size) * 2.2);
  height: calc(var(--dv-marker-size) * 0.62);
  padding: 0 10px;
  font-size: 10px;
  color: #04121f;
  background: var(--dv-marker-color);
  border-radius: 3px;
}

.dv-marker.is-label .dv-marker__label {
  display: none;
}

.dv-marker.is-label .dv-marker__glyph {
  font-size: 10px;
  font-weight: 500;
  color: #04121f;
}

.dv-marker.is-plate .dv-marker__glyph {
  font-size: 10px;
  font-weight: 500;
  color: #eafcff;
}

@keyframes dv-marker-pulse {
  0% {
    opacity: 0.7;
    transform: translateX(-50%) scale(0.4);
  }

  100% {
    opacity: 0;
    transform: translateX(-50%) scale(1.6);
  }
}
</style>
