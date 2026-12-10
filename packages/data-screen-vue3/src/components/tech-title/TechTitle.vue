<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { TechTitleProps } from './types'

defineOptions({ name: 'DvTechTitle' })

const props = withDefaults(defineProps<TechTitleProps>(), {
  title: '科技风数据可视化标题栏',
  subtitle: '',
  variant: 'wing',
  color: '#0b6cff',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-tech-color': props.color,
  '--dv-tech-light': withAlpha(props.color, 0.65),
  '--dv-tech-soft': withAlpha(props.color, 0.18),
  '--dv-tech-glow': withAlpha(props.color, 0.4),
}))
</script>

<template>
  <div class="dv-tech-title" :class="`is-${variant}`" :style="rootStyle">
    <span class="dv-tech-title__wing is-left" aria-hidden="true">
      <i class="seg" /><i class="seg" /><i class="seg" />
    </span>

    <div class="dv-tech-title__band">
      <span class="dv-tech-title__text">{{ title }}</span>
      <span v-if="subtitle" class="dv-tech-title__sub">{{ subtitle }}</span>
    </div>

    <span class="dv-tech-title__wing is-right" aria-hidden="true">
      <i class="seg" /><i class="seg" /><i class="seg" />
    </span>
  </div>
</template>

<style scoped>
.dv-tech-title {
  display: flex;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  height: 64px;
  user-select: none;
}

.dv-tech-title__band {
  position: relative;
  z-index: 2;
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 2px;
  align-items: center;
  justify-content: center;
  min-width: 300px;
  height: 38px;
  padding: 0 30px;
  background: linear-gradient(180deg, #22a8ff 0%, var(--dv-tech-color) 55%, #0644b8 100%);
  clip-path: polygon(16px 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 16px 100%, 0 50%);
  filter: drop-shadow(0 0 10px var(--dv-tech-glow));
}

.dv-tech-title__text {
  font-size: 17px;
  font-weight: 600;
  line-height: 1.15;
  color: #ffffff;
  letter-spacing: 0.16em;
  text-shadow: 0 1px 2px rgba(0, 32, 90, 0.5);
  white-space: nowrap;
}

.dv-tech-title__sub {
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 9px;
  color: rgba(255, 255, 255, 0.72);
  letter-spacing: 0.2em;
}

.dv-tech-title__wing {
  position: relative;
  display: flex;
  flex: 1;
  gap: 6px;
  align-items: center;
  min-width: 40px;
  height: 38px;
}

.dv-tech-title__wing::before {
  position: absolute;
  top: 50%;
  right: 0;
  left: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--dv-tech-light));
  content: '';
}

.dv-tech-title__wing.is-right::before {
  background: linear-gradient(90deg, var(--dv-tech-light), transparent);
}

.dv-tech-title__wing .seg {
  position: relative;
  z-index: 1;
  display: block;
  width: 30px;
  height: 9px;
  background: linear-gradient(135deg, var(--dv-tech-color), rgba(37, 212, 255, 0.25));
  clip-path: polygon(10px 0, 100% 0, 100% 100%, 0 100%);
  opacity: 0.85;
}

.dv-tech-title__wing.is-left {
  justify-content: flex-end;
  padding-right: 22px;
}

.dv-tech-title__wing.is-right {
  padding-left: 22px;
}

.dv-tech-title__wing.is-right .seg {
  background: linear-gradient(225deg, var(--dv-tech-color), rgba(37, 212, 255, 0.25));
  clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 100%, 0 100%);
}

/* 双翼 + 端点 */
.dv-tech-title.is-wing .dv-tech-title__wing::after {
  position: absolute;
  top: 50%;
  width: 7px;
  height: 7px;
  margin-top: -3.5px;
  background: var(--dv-tech-color);
  border: 1px solid rgba(180, 235, 255, 0.8);
  border-radius: 50%;
  box-shadow: 0 0 8px var(--dv-tech-glow);
  content: '';
}

.dv-tech-title.is-wing .dv-tech-title__wing.is-left::after {
  left: 2px;
}

.dv-tech-title.is-wing .dv-tech-title__wing.is-right::after {
  right: 2px;
}

/* 双线 */
.dv-tech-title.is-double .dv-tech-title__wing::before {
  height: 4px;
  background: none;
  border-top: 1px solid var(--dv-tech-light);
  border-bottom: 1px solid var(--dv-tech-light);
}

.dv-tech-title.is-double .dv-tech-title__wing .seg {
  height: 8px;
  width: 40px;
  opacity: 0.5;
}

/* 箭头 */
.dv-tech-title.is-chevron .dv-tech-title__wing .seg {
  width: 22px;
  height: 16px;
  background: linear-gradient(135deg, var(--dv-tech-color), rgba(37, 212, 255, 0.35));
  clip-path: polygon(0 0, 55% 0, 100% 50%, 55% 100%, 0 100%, 45% 50%);
  opacity: 0.85;
}

.dv-tech-title.is-chevron .dv-tech-title__wing.is-right .seg {
  background: linear-gradient(225deg, var(--dv-tech-color), rgba(37, 212, 255, 0.35));
  clip-path: polygon(45% 0, 100% 0, 55% 50%, 100% 100%, 45% 100%, 0 50%);
}

/* 斜切 */
.dv-tech-title.is-slant .dv-tech-title__band {
  clip-path: polygon(22px 0, 100% 0, calc(100% - 22px) 100%, 0 100%);
  border-radius: 0;
}

.dv-tech-title.is-slant .dv-tech-title__wing .seg {
  height: 12px;
  background: linear-gradient(135deg, var(--dv-tech-color), transparent 75%);
  clip-path: polygon(30% 0, 100% 0, 70% 100%, 0 100%);
}

/* 下划线 */
.dv-tech-title.is-underline .dv-tech-title__band {
  height: 36px;
  background: transparent;
  clip-path: none;
  border-bottom: 2px solid var(--dv-tech-color);
  box-shadow: 0 6px 10px -8px var(--dv-tech-glow);
  filter: none;
}

.dv-tech-title.is-underline .dv-tech-title__text {
  color: var(--dv-tech-color);
  text-shadow: none;
}

.dv-tech-title.is-underline .dv-tech-title__sub {
  color: var(--dv-tech-light);
}

.dv-tech-title.is-underline .dv-tech-title__wing::before {
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--dv-tech-color));
}

.dv-tech-title.is-underline .dv-tech-title__wing.is-right::before {
  background: linear-gradient(90deg, var(--dv-tech-color), transparent);
}

/* 节点 */
.dv-tech-title.is-node .dv-tech-title__band {
  background: transparent;
  clip-path: none;
  filter: none;
}

.dv-tech-title.is-node .dv-tech-title__text {
  color: var(--dv-tech-color);
  text-shadow: 0 0 12px var(--dv-tech-glow);
}

.dv-tech-title.is-node .dv-tech-title__sub {
  color: var(--dv-tech-light);
}

.dv-tech-title.is-node .dv-tech-title__wing::before {
  height: 1px;
}

.dv-tech-title.is-node .dv-tech-title__wing::after {
  position: absolute;
  top: 50%;
  width: 12px;
  height: 12px;
  margin-top: -6px;
  background: #ffffff;
  border: 2px solid var(--dv-tech-color);
  border-radius: 50%;
  box-shadow:
    0 0 0 3px var(--dv-tech-soft),
    0 0 10px var(--dv-tech-glow);
  content: '';
}

.dv-tech-title.is-node .dv-tech-title__wing.is-left::after {
  right: 14px;
}

.dv-tech-title.is-node .dv-tech-title__wing.is-right::after {
  left: 14px;
}

.dv-tech-title.is-node .dv-tech-title__wing .seg {
  display: none;
}

/* 阶梯 */
.dv-tech-title.is-step .dv-tech-title__band {
  clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 50%, calc(100% - 18px) 100%, 0 100%, 10px 50%);
}

.dv-tech-title.is-step .dv-tech-title__wing .seg {
  height: 14px;
  clip-path: polygon(0 0, 100% 0, 100% 60%, 55% 60%, 55% 100%, 0 100%);
  opacity: 0.7;
}

/* 箭尾 */
.dv-tech-title.is-arrow .dv-tech-title__band {
  clip-path: polygon(0 50%, 16px 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 16px 100%);
}

.dv-tech-title.is-arrow .dv-tech-title__wing .seg {
  width: 6px;
  height: 18px;
  background: var(--dv-tech-color);
  clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);
  opacity: 0.75;
}
</style>
