<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { FrameProps } from './types'

defineOptions({ name: 'DvFrame' })

const props = withDefaults(defineProps<FrameProps>(), {
  variant: 'corner',
  title: '',
  color: '#00c2ff',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-frame-color': props.color,
  '--dv-frame-soft': withAlpha(props.color, 0.16),
  '--dv-frame-line': withAlpha(props.color, 0.55),
  '--dv-frame-glow': withAlpha(props.color, 0.4),
}))

const corners = ['tl', 'tr', 'bl', 'br'] as const
</script>

<template>
  <div class="dv-frame" :class="`is-${variant}`" :style="rootStyle">
    <span class="dv-frame__line is-top" aria-hidden="true" />
    <span class="dv-frame__line is-bottom" aria-hidden="true" />
    <span class="dv-frame__line is-left" aria-hidden="true" />
    <span class="dv-frame__line is-right" aria-hidden="true" />

    <span
      v-for="corner in corners"
      :key="corner"
      class="dv-frame__corner"
      :class="`is-${corner}`"
      aria-hidden="true"
    />

    <span class="dv-frame__accent is-tr" aria-hidden="true" />
    <span class="dv-frame__accent is-bl" aria-hidden="true" />
    <span v-if="title" class="dv-frame__title">{{ title }}</span>

    <div class="dv-frame__body">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-frame {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 80px;
  color: #cfe8ff;
  background: linear-gradient(180deg, var(--dv-frame-soft), transparent 42%);
  border: 1px solid var(--dv-frame-soft);
  border-radius: 6px;
  box-shadow: inset 0 0 24px var(--dv-frame-soft);
}

.dv-frame__line {
  position: absolute;
  pointer-events: none;
  background: linear-gradient(90deg, transparent, var(--dv-frame-line), transparent);
  opacity: 0.7;
}

.dv-frame__line.is-top,
.dv-frame__line.is-bottom {
  right: 10%;
  left: 10%;
  height: 1px;
}

.dv-frame__line.is-top {
  top: -1px;
}

.dv-frame__line.is-bottom {
  bottom: -1px;
}

.dv-frame__line.is-left,
.dv-frame__line.is-right {
  top: 12%;
  bottom: 12%;
  width: 1px;
  background: linear-gradient(180deg, transparent, var(--dv-frame-line), transparent);
}

.dv-frame__line.is-left {
  left: -1px;
}

.dv-frame__line.is-right {
  right: -1px;
}

.dv-frame__corner {
  position: absolute;
  width: 18px;
  height: 18px;
  border-style: solid;
  border-color: var(--dv-frame-color);
  filter: drop-shadow(0 0 4px var(--dv-frame-glow));
  pointer-events: none;
}

.dv-frame__corner.is-tl {
  top: -1px;
  left: -1px;
  border-width: 2px 0 0 2px;
}

.dv-frame__corner.is-tr {
  top: -1px;
  right: -1px;
  border-width: 2px 2px 0 0;
}

.dv-frame__corner.is-bl {
  bottom: -1px;
  left: -1px;
  border-width: 0 0 2px 2px;
}

.dv-frame__corner.is-br {
  right: -1px;
  bottom: -1px;
  border-width: 0 2px 2px 0;
}

.dv-frame__accent {
  position: absolute;
  pointer-events: none;
  opacity: 0;
}

.dv-frame__title {
  position: absolute;
  top: -11px;
  left: 50%;
  z-index: 3;
  padding: 1px 18px;
  font-size: 12px;
  font-weight: 600;
  color: var(--dv-frame-color);
  letter-spacing: 0.14em;
  background: #06182a;
  border: 1px solid var(--dv-frame-line);
  clip-path: polygon(10px 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 10px 100%, 0 50%);
  transform: translateX(-50%);
  white-space: nowrap;
}

.dv-frame__body {
  position: relative;
  z-index: 2;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 18px;
  overflow: hidden;
}

/* 1. 双线角框 */
.dv-frame.is-corner {
  border-radius: 8px;
}

.dv-frame.is-corner::before {
  position: absolute;
  inset: 5px;
  border: 1px solid var(--dv-frame-soft);
  border-radius: 5px;
  content: '';
  pointer-events: none;
}

.dv-frame.is-corner .dv-frame__corner {
  width: 26px;
  height: 26px;
}

/* 2. 切角框 */
.dv-frame.is-notch {
  border: none;
  border-radius: 0;
  background: linear-gradient(180deg, var(--dv-frame-soft), transparent 42%);
  clip-path: polygon(16px 0, calc(100% - 16px) 0, 100% 16px, 100% calc(100% - 16px), calc(100% - 16px) 100%, 16px 100%, 0 calc(100% - 16px), 0 16px);
  box-shadow:
    inset 0 0 0 1px var(--dv-frame-line),
    inset 0 0 24px var(--dv-frame-soft);
}

.dv-frame.is-notch .dv-frame__corner {
  display: none;
}

.dv-frame.is-notch .dv-frame__line {
  opacity: 0.45;
}

/* 3. 非对称框 */
.dv-frame.is-asym {
  border-radius: 0;
  border-color: var(--dv-frame-line);
}

.dv-frame.is-asym .dv-frame__accent.is-tr {
  top: 5px;
  right: 5px;
  width: 88px;
  height: 8px;
  background: repeating-linear-gradient(90deg, var(--dv-frame-color) 0 6px, transparent 6px 12px);
  opacity: 0.85;
}

.dv-frame.is-asym .dv-frame__accent.is-bl {
  bottom: 5px;
  left: 5px;
  width: 56px;
  height: 8px;
  background: repeating-linear-gradient(90deg, var(--dv-frame-line) 0 10px, transparent 10px 16px);
  opacity: 0.8;
}

.dv-frame.is-asym .dv-frame__corner.is-tl {
  width: 42px;
  height: 42px;
}

/* 4. 底部小标签 */
.dv-frame.is-tab {
  border-radius: 4px;
  clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
}

.dv-frame.is-tab::after {
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 72px;
  height: 4px;
  background: linear-gradient(90deg, transparent, var(--dv-frame-color), transparent);
  content: '';
  transform: translateX(-50%);
  pointer-events: none;
}

.dv-frame.is-notch .dv-frame__title,
.dv-frame.is-tab .dv-frame__title {
  top: 9px;
  left: 16px;
  padding: 0;
  font-size: 11px;
  background: transparent;
  border: none;
  clip-path: none;
  transform: none;
}

.dv-frame.is-notch .dv-frame__body,
.dv-frame.is-tab .dv-frame__body {
  padding-top: 34px;
}

/* 5. 分段边框 */
.dv-frame.is-segment {
  border: 1px dashed var(--dv-frame-line);
  border-radius: 0;
}

.dv-frame.is-segment .dv-frame__line {
  height: 4px;
  background: repeating-linear-gradient(90deg, var(--dv-frame-color) 0 14px, transparent 14px 22px);
  opacity: 0.85;
}

.dv-frame.is-segment .dv-frame__line.is-left,
.dv-frame.is-segment .dv-frame__line.is-right {
  width: 4px;
  height: auto;
  background: repeating-linear-gradient(180deg, var(--dv-frame-color) 0 14px, transparent 14px 22px);
}

/* 6. 点线框 */
.dv-frame.is-dotted {
  border: 1px dotted var(--dv-frame-line);
  border-radius: 12px;
}

.dv-frame.is-dotted .dv-frame__line {
  background: none;
}

.dv-frame.is-dotted .dv-frame__corner {
  border-style: dotted;
}

/* 7. 网格框 */
.dv-frame.is-grid {
  border-color: var(--dv-frame-line);
  background:
    linear-gradient(rgba(0, 194, 255, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 194, 255, 0.06) 1px, transparent 1px),
    linear-gradient(180deg, var(--dv-frame-soft), transparent 45%);
  background-size: 22px 22px, 22px 22px, 100% 100%;
  box-shadow:
    inset 0 0 26px var(--dv-frame-soft),
    0 0 18px -6px var(--dv-frame-glow);
}

.dv-frame.is-grid .dv-frame__line {
  background: linear-gradient(90deg, transparent, var(--dv-frame-color), transparent);
  opacity: 0.9;
}

/* 8. 角括号 */
.dv-frame.is-bracket {
  border-color: transparent;
  box-shadow: none;
  background: radial-gradient(circle at 50% 0, var(--dv-frame-soft), transparent 62%);
}

.dv-frame.is-bracket .dv-frame__corner {
  width: 36px;
  height: 36px;
}

.dv-frame.is-bracket .dv-frame__line {
  opacity: 0.5;
}
</style>
