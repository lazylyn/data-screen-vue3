<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { SmallTitleProps } from './types'

defineOptions({ name: 'DvSmallTitle' })

const props = withDefaults(defineProps<SmallTitleProps>(), {
  title: '可视化小标题',
  date: '',
  extra: '',
  variant: 'block',
  color: '#00c2ff',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-small-title-color': props.color,
  '--dv-small-title-soft': withAlpha(props.color, 0.16),
  '--dv-small-title-line': withAlpha(props.color, 0.5),
  '--dv-small-title-glow': withAlpha(props.color, 0.45),
}))

const showDate = computed(() => Boolean(props.date) || props.variant === 'date')
</script>

<template>
  <div class="dv-small-title" :class="`is-${variant}`" :style="rootStyle">
    <span class="dv-small-title__mark" aria-hidden="true" />
    <span class="dv-small-title__text">{{ title }}</span>
    <span class="dv-small-title__line is-left" aria-hidden="true" />
    <span v-if="showDate" class="dv-small-title__date">{{ date || '2026/09/10 12:00' }}</span>
    <span class="dv-small-title__line is-right" aria-hidden="true" />
    <span class="dv-small-title__extra">{{ extra }}<slot /></span>
  </div>
</template>

<style scoped>
.dv-small-title {
  position: relative;
  display: flex;
  gap: 8px;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  height: 38px;
  padding: 0 10px 0 4px;
  overflow: hidden;
  color: #e8fbff;
  background: transparent;
}

.dv-small-title__mark {
  position: relative;
  flex: none;
  width: 4px;
  height: 17px;
  background: var(--dv-small-title-color);
  border-radius: 1px;
  box-shadow: 0 0 10px var(--dv-small-title-glow);
}

.dv-small-title__text {
  flex: none;
  font-size: 14px;
  font-weight: 600;
  color: #f0fdff;
  letter-spacing: 0.08em;
  text-shadow: 0 0 12px var(--dv-small-title-glow);
  white-space: nowrap;
}

.dv-small-title__line {
  height: 1px;
  background: linear-gradient(90deg, var(--dv-small-title-line), transparent);
}

.dv-small-title__line.is-left {
  flex: 1;
  min-width: 16px;
}

.dv-small-title__line.is-right {
  display: none;
  width: 64px;
  background: linear-gradient(90deg, transparent, var(--dv-small-title-line));
}

.dv-small-title__date {
  flex: none;
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 10px;
  color: rgba(216, 243, 255, 0.55);
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.06em;
}

.dv-small-title__extra {
  flex: none;
  font-size: 10px;
  color: rgba(216, 243, 255, 0.5);
}

/* 斜切底 */
.dv-small-title.is-angle {
  width: 78%;
  padding-left: 14px;
  background: linear-gradient(90deg, var(--dv-small-title-soft), rgba(0, 194, 255, 0.04) 60%, transparent);
  clip-path: polygon(0 0, 100% 0, calc(100% - 18px) 100%, 0 100%);
}

.dv-small-title.is-angle .dv-small-title__line {
  display: none;
}

/* 箭头 */
.dv-small-title.is-arrow .dv-small-title__mark {
  width: 9px;
  height: 14px;
  background: var(--dv-small-title-color);
  border-radius: 0;
  clip-path: polygon(0 0, 100% 50%, 0 100%, 28% 50%);
  box-shadow: none;
}

/* 左上角括号 */
.dv-small-title.is-bracket {
  padding-left: 12px;
  border-left: 2px solid var(--dv-small-title-color);
  border-bottom: 1px solid var(--dv-small-title-line);
}

.dv-small-title.is-bracket .dv-small-title__mark {
  width: 6px;
  height: 6px;
  background: transparent;
  border: 1px solid var(--dv-small-title-color);
  border-radius: 0;
  box-shadow: 0 0 8px var(--dv-small-title-glow);
}

/* 纯线条 */
.dv-small-title.is-line .dv-small-title__mark {
  display: none;
}

.dv-small-title.is-line .dv-small-title__line.is-left {
  height: 2px;
  background: linear-gradient(90deg, var(--dv-small-title-color), transparent);
}

/* 点线 */
.dv-small-title.is-dotted .dv-small-title__line.is-left {
  height: 2px;
  background: repeating-linear-gradient(90deg, var(--dv-small-title-color) 0 3px, transparent 3px 7px);
  opacity: 0.6;
}

/* 渐变条 */
.dv-small-title.is-gradient {
  background: linear-gradient(90deg, var(--dv-small-title-soft), rgba(0, 194, 255, 0.04) 70%, transparent);
  border-left: 2px solid var(--dv-small-title-color);
}

.dv-small-title.is-gradient .dv-small-title__mark {
  display: none;
}

/* 斜杠 */
.dv-small-title.is-slash .dv-small-title__mark {
  width: 5px;
  height: 18px;
  background: var(--dv-small-title-color);
  transform: skewX(-22deg);
}

/* 圆点 */
.dv-small-title.is-dot .dv-small-title__mark {
  width: 8px;
  height: 8px;
  background: var(--dv-small-title-color);
  border: 2px solid rgba(4, 14, 28, 0.9);
  border-radius: 50%;
  box-shadow:
    0 0 0 1px var(--dv-small-title-line),
    0 0 12px var(--dv-small-title-glow);
}

/* 日期 */
.dv-small-title.is-date .dv-small-title__line.is-left {
  background: linear-gradient(90deg, var(--dv-small-title-line), transparent 45%);
}

/* 双翼 */
.dv-small-title.is-wing {
  justify-content: center;
  gap: 12px;
}

.dv-small-title.is-wing .dv-small-title__mark {
  width: 5px;
  height: 5px;
  border-radius: 50%;
}

.dv-small-title.is-wing .dv-small-title__line.is-left,
.dv-small-title.is-wing .dv-small-title__line.is-right {
  display: block;
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--dv-small-title-line));
}

.dv-small-title.is-wing .dv-small-title__line.is-right {
  background: linear-gradient(90deg, var(--dv-small-title-line), transparent);
}

/* 右侧色块 */
.dv-small-title.is-split {
  padding-right: 0;
}

.dv-small-title.is-split::after {
  position: absolute;
  top: 0;
  right: 0;
  width: 22px;
  height: 100%;
  background: linear-gradient(135deg, var(--dv-small-title-color), transparent 70%);
  content: '';
  opacity: 0.55;
}
</style>
