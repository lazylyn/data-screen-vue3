<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { PointMarkerProps } from './types'

defineOptions({ name: 'DvPointMarker' })

const props = withDefaults(defineProps<PointMarkerProps>(), {
  variant: 1,
  color: '#00c2ff',
  label: '',
  value: undefined,
  size: 40,
  pulse: true,
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-point-color': props.color,
  '--dv-point-soft': withAlpha(props.color, 0.18),
  '--dv-point-glow': withAlpha(props.color, 0.5),
  '--dv-point-size': `${Math.max(20, props.size)}px`,
}))
</script>

<template>
  <div class="dv-point-marker" :class="[`is-style-${variant}`, { 'has-pulse': pulse }]" :style="rootStyle">
    <span v-if="value !== undefined" class="dv-point-marker__value">{{ value }}</span>

    <div class="dv-point-marker__stage">
      <span class="dv-point-marker__halo" aria-hidden="true" />
      <span class="dv-point-marker__base" aria-hidden="true" />
      <span class="dv-point-marker__core">
        <slot>
          <span class="dv-point-marker__dot" />
        </slot>
      </span>
    </div>

    <span v-if="label" class="dv-point-marker__label">{{ label }}</span>
  </div>
</template>

<style scoped>
.dv-point-marker {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  gap: 6px;
  align-items: center;
  justify-content: flex-end;
  padding-top: 16px;
  user-select: none;
}

.dv-point-marker__value {
  position: absolute;
  top: 0;
  left: 50%;
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 12px;
  font-weight: 700;
  color: var(--dv-point-color);
  text-shadow: 0 0 10px var(--dv-point-glow);
  transform: translateX(-50%);
  white-space: nowrap;
}

.dv-point-marker__stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: calc(var(--dv-point-size) * 1.35);
  height: calc(var(--dv-point-size) * 1.35);
}

.dv-point-marker__halo,
.dv-point-marker__base,
.dv-point-marker__core {
  position: absolute;
}

.dv-point-marker__halo {
  width: 100%;
  height: 100%;
  border: 1px solid var(--dv-point-color);
  border-radius: 50%;
  opacity: 0;
}

.has-pulse .dv-point-marker__halo {
  animation: dv-point-pulse 2.2s ease-out infinite;
}

.dv-point-marker__base {
  bottom: 8%;
  left: 50%;
  width: 100%;
  height: 26%;
  background: radial-gradient(ellipse, var(--dv-point-soft), transparent 70%);
  border: 1px solid var(--dv-point-color);
  border-radius: 50%;
  box-shadow: 0 0 12px var(--dv-point-glow);
  transform: translateX(-50%);
}

.dv-point-marker__core {
  bottom: 26%;
  left: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translateX(-50%);
}

.dv-point-marker__dot {
  display: block;
  width: calc(var(--dv-point-size) * 0.5);
  height: calc(var(--dv-point-size) * 0.5);
  background: var(--dv-point-color);
  border-radius: 50%;
  box-shadow: 0 0 14px var(--dv-point-glow);
}

.dv-point-marker__label {
  font-size: 11px;
  color: rgba(216, 243, 255, 0.72);
  white-space: nowrap;
}

/* 1. 圆环 + 菱形核心 */
.dv-point-marker.is-style-1 .dv-point-marker__core {
  width: calc(var(--dv-point-size) * 0.5);
  height: calc(var(--dv-point-size) * 0.5);
  background: var(--dv-point-color);
  box-shadow: 0 0 14px var(--dv-point-glow);
  transform: translateX(-50%) rotate(45deg);
}

.dv-point-marker.is-style-1 .dv-point-marker__dot {
  width: 40%;
  height: 40%;
  background: #ffffff;
}

.dv-point-marker.is-style-1 .dv-point-marker__base {
  width: 115%;
  height: 36%;
  bottom: 2%;
}

/* 2. V 形翼 */
.dv-point-marker.is-style-2 .dv-point-marker__core {
  width: calc(var(--dv-point-size) * 0.62);
  height: calc(var(--dv-point-size) * 0.46);
  background: linear-gradient(180deg, #ffffff, var(--dv-point-color));
  clip-path: polygon(0 0, 50% 42%, 100% 0, 100% 45%, 50% 90%, 0 45%);
  filter: drop-shadow(0 0 6px var(--dv-point-glow));
}

.dv-point-marker.is-style-2 .dv-point-marker__dot {
  display: none;
}

/* 3. 底座 + 立杆 */
.dv-point-marker.is-style-3 .dv-point-marker__core {
  width: calc(var(--dv-point-size) * 0.12);
  height: calc(var(--dv-point-size) * 0.62);
  bottom: 20%;
  background: linear-gradient(180deg, var(--dv-point-color), transparent);
  transform: translateX(-50%);
}

.dv-point-marker.is-style-3 .dv-point-marker__dot {
  width: calc(var(--dv-point-size) * 0.42);
  height: calc(var(--dv-point-size) * 0.42);
  margin-top: calc(var(--dv-point-size) * -0.55);
}

.dv-point-marker.is-style-3 .dv-point-marker__base {
  width: 82%;
  height: 20%;
  border-radius: 4px;
  clip-path: polygon(16% 0, 84% 0, 100% 100%, 0 100%);
}

/* 4. 齿轮针 */
.dv-point-marker.is-style-4 .dv-point-marker__core {
  width: calc(var(--dv-point-size) * 0.62);
  height: calc(var(--dv-point-size) * 0.62);
  color: var(--dv-point-color);
  background: radial-gradient(circle, var(--dv-point-soft), rgba(4, 14, 28, 0.95));
  border: 2px solid var(--dv-point-color);
  border-radius: 50%;
  box-shadow: 0 0 14px var(--dv-point-glow);
}

.dv-point-marker.is-style-4 .dv-point-marker__dot {
  display: none;
}

/* 5. 脉冲 + 标签框 */
.dv-point-marker.is-style-5 .dv-point-marker__base {
  width: 90%;
  height: 30%;
  border-radius: 50%;
}

.dv-point-marker.is-style-5 .dv-point-marker__label {
  padding: 1px 8px;
  border: 1px solid var(--dv-point-color);
  border-radius: 2px;
  background: rgba(4, 14, 28, 0.8);
}

/* 6. 城市标签 + 指针 */
.dv-point-marker.is-style-6 .dv-point-marker__stage {
  height: calc(var(--dv-point-size) * 0.75);
}

.dv-point-marker.is-style-6 .dv-point-marker__core {
  display: none;
}

.dv-point-marker.is-style-6 .dv-point-marker__label {
  padding: 2px 12px;
  color: var(--dv-point-color);
  background: linear-gradient(180deg, var(--dv-point-soft), rgba(4, 14, 28, 0.9));
  border: 1px solid var(--dv-point-color);
  border-radius: 2px;
  box-shadow: 0 0 10px var(--dv-point-glow);
}

.dv-point-marker.is-style-6 .dv-point-marker__stage::after {
  position: absolute;
  bottom: 12%;
  left: 50%;
  width: 0;
  height: 0;
  border-top: 8px solid var(--dv-point-color);
  border-right: 6px solid transparent;
  border-left: 6px solid transparent;
  content: '';
  transform: translateX(-50%);
}

.dv-point-marker.is-style-6 .dv-point-marker__base {
  display: none;
}

/* 7. 5G 圆针 */
.dv-point-marker.is-style-7 .dv-point-marker__core {
  width: calc(var(--dv-point-size) * 0.62);
  height: calc(var(--dv-point-size) * 0.62);
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  background: var(--dv-point-color);
  border: 2px solid rgba(255, 255, 255, 0.7);
  border-radius: 50%;
  box-shadow: 0 0 14px var(--dv-point-glow);
}

.dv-point-marker.is-style-7 .dv-point-marker__dot {
  display: none;
}

/* 8. 针 + 圆环底 */
.dv-point-marker.is-style-8 .dv-point-marker__base {
  width: 78%;
  height: 22%;
  border-width: 2px;
}

.dv-point-marker.is-style-8 .dv-point-marker__core {
  width: calc(var(--dv-point-size) * 0.5);
  height: calc(var(--dv-point-size) * 0.5);
  background: var(--dv-point-color);
  border: 2px solid #ffffff;
  border-radius: 50% 50% 50% 0;
  transform: translateX(-50%) rotate(-45deg);
}

.dv-point-marker.is-style-8 .dv-point-marker__dot {
  display: none;
}

/* 9. 光环针 */
.dv-point-marker.is-style-9 .dv-point-marker__halo {
  width: 86%;
  height: 86%;
  border-width: 2px;
  opacity: 0.6;
}

.dv-point-marker.is-style-9 .dv-point-marker__core {
  width: calc(var(--dv-point-size) * 0.34);
  height: calc(var(--dv-point-size) * 0.34);
  background: var(--dv-point-color);
  border-radius: 50%;
  box-shadow: 0 0 18px var(--dv-point-glow);
}

.dv-point-marker.is-style-9 .dv-point-marker__dot {
  display: none;
}

/* 10. 柱状底座 */
.dv-point-marker.is-style-10 .dv-point-marker__base {
  width: 86%;
  height: 34%;
  background:
    linear-gradient(90deg, transparent 10%, var(--dv-point-color) 10% 22%, transparent 22% 34%, var(--dv-point-color) 34% 46%, transparent 46% 58%, var(--dv-point-color) 58% 70%, transparent 70% 82%, var(--dv-point-color) 82% 94%, transparent 94%);
  border: none;
  border-radius: 0;
  opacity: 0.7;
}

.dv-point-marker.is-style-10 .dv-point-marker__core {
  bottom: 30%;
}

.dv-point-marker.is-style-10 .dv-point-marker__value {
  top: 0;
}

/* 11. 3D 底座 + 齿轮 */
.dv-point-marker.is-style-11 .dv-point-marker__base {
  width: 110%;
  height: 34%;
  bottom: 0;
  border: 1px solid var(--dv-point-color);
  border-radius: 50%;
  background: radial-gradient(ellipse at 50% 30%, var(--dv-point-soft), rgba(4, 14, 28, 0.9));
  box-shadow: 0 8px 18px -6px var(--dv-point-glow);
}

.dv-point-marker.is-style-11 .dv-point-marker__core {
  width: calc(var(--dv-point-size) * 0.58);
  height: calc(var(--dv-point-size) * 0.58);
  color: var(--dv-point-color);
  background: radial-gradient(circle, var(--dv-point-soft), rgba(4, 14, 28, 0.95));
  border: 2px solid var(--dv-point-color);
  border-radius: 50%;
}

.dv-point-marker.is-style-11 .dv-point-marker__dot {
  display: none;
}

/* 12. 定位针 + 底座 */
.dv-point-marker.is-style-12 .dv-point-marker__core {
  width: calc(var(--dv-point-size) * 0.58);
  height: calc(var(--dv-point-size) * 0.58);
  color: #ffffff;
  background: var(--dv-point-color);
  border-radius: 50% 50% 50% 0;
  box-shadow: 0 0 14px var(--dv-point-glow);
  transform: translateX(-50%) rotate(-45deg);
}

.dv-point-marker.is-style-12 .dv-point-marker__dot {
  width: 34%;
  height: 34%;
  background: #ffffff;
}

.dv-point-marker.is-style-12 .dv-point-marker__base {
  width: 70%;
  height: 18%;
  bottom: 2%;
}

/* 13. 三角告警 */
.dv-point-marker.is-style-13 .dv-point-marker__stage {
  width: auto;
  height: auto;
}

.dv-point-marker.is-style-13 .dv-point-marker__core {
  position: relative;
  display: inline-flex;
  gap: 8px;
  align-items: center;
  padding: 6px 14px;
  color: var(--dv-point-color);
  background: rgba(4, 14, 28, 0.9);
  border: 1px solid var(--dv-point-color);
  clip-path: polygon(14px 0, 100% 0, 100% 100%, 0 100%, 0 14px);
  transform: none;
  left: auto;
  bottom: auto;
}

.dv-point-marker.is-style-13 .dv-point-marker__core::before {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 16px;
  font-size: 11px;
  font-weight: 700;
  color: #04121f;
  content: '!';
  background: var(--dv-point-color);
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
}

.dv-point-marker.is-style-13 .dv-point-marker__dot,
.dv-point-marker.is-style-13 .dv-point-marker__base,
.dv-point-marker.is-style-13 .dv-point-marker__halo,
.dv-point-marker.is-style-13 .dv-point-marker__label {
  display: none;
}

@keyframes dv-point-pulse {
  0% {
    opacity: 0.7;
    transform: scale(0.5);
  }
  70% {
    opacity: 0;
    transform: scale(1.3);
  }
  100% {
    opacity: 0;
    transform: scale(1.3);
  }
}
</style>
