<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { TitleBarProps } from './types'

defineOptions({ name: 'DvTitleBar' })

const props = withDefaults(defineProps<TitleBarProps>(), {
  title: '科技风数据可视化标题栏',
  subtitle: '',
  variant: 'tech',
  color: '#00c2ff',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-title-color': props.color,
  '--dv-title-soft': withAlpha(props.color, 0.18),
  '--dv-title-glow': withAlpha(props.color, 0.45),
  '--dv-title-line': withAlpha(props.color, 0.55),
}))
</script>

<template>
  <div class="dv-title-bar" :class="`is-${variant}`" :style="rootStyle">
    <span class="dv-title-bar__line is-left" aria-hidden="true" />
    <span class="dv-title-bar__deco is-left" aria-hidden="true" />

    <div v-if="$slots.left" class="dv-title-bar__side is-left">
      <slot name="left" />
    </div>

    <div class="dv-title-bar__center">
      <span class="dv-title-bar__edge is-left" aria-hidden="true" />
      <div class="dv-title-bar__titles">
        <h3 class="dv-title-bar__text">
          <slot>{{ title }}</slot>
        </h3>
        <p v-if="subtitle" class="dv-title-bar__subtitle">{{ subtitle }}</p>
      </div>
      <span class="dv-title-bar__edge is-right" aria-hidden="true" />
    </div>

    <div v-if="$slots.right" class="dv-title-bar__side is-right">
      <slot name="right" />
    </div>

    <span class="dv-title-bar__deco is-right" aria-hidden="true" />
    <span class="dv-title-bar__line is-right" aria-hidden="true" />
  </div>
</template>

<style scoped>
.dv-title-bar {
  display: flex;
  gap: 8px;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  height: 44px;
  overflow: hidden;
  color: #eafcff;
}

.dv-title-bar__line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--dv-title-line), transparent);
}

.dv-title-bar__line.is-left {
  background: linear-gradient(90deg, transparent, var(--dv-title-line));
}

.dv-title-bar__line.is-right {
  background: linear-gradient(90deg, var(--dv-title-line), transparent);
}

.dv-title-bar__deco {
  position: relative;
  flex: none;
  width: 34px;
  height: 12px;
}

.dv-title-bar__deco::before,
.dv-title-bar__deco::after {
  position: absolute;
  top: 2px;
  width: 10px;
  height: 8px;
  content: '';
  border-top: 1px solid var(--dv-title-color);
  border-bottom: 1px solid var(--dv-title-color);
  opacity: 0.7;
}

.dv-title-bar__deco.is-left::before {
  left: 0;
}

.dv-title-bar__deco.is-left::after {
  left: 13px;
}

.dv-title-bar__deco.is-right::before {
  right: 0;
}

.dv-title-bar__deco.is-right::after {
  right: 13px;
}

.dv-title-bar__center {
  position: relative;
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  min-width: 220px;
  height: 32px;
  padding: 0 30px;
  background: linear-gradient(180deg, var(--dv-title-soft), rgba(3, 14, 28, 0.9));
  border-top: 1px solid var(--dv-title-color);
  border-bottom: 1px solid var(--dv-title-color);
  clip-path: polygon(14px 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 14px 100%, 0 50%);
  filter: drop-shadow(0 0 8px var(--dv-title-glow));
}

.dv-title-bar__text {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--dv-title-color);
  letter-spacing: 0.14em;
  text-shadow: 0 0 12px var(--dv-title-glow);
  white-space: nowrap;
}

.dv-title-bar__titles {
  display: flex;
  flex-direction: column;
  gap: 1px;
  align-items: center;
}

.dv-title-bar__subtitle {
  margin: 0;
  font-size: 10px;
  color: rgba(216, 243, 255, 0.55);
  letter-spacing: 0.12em;
  white-space: nowrap;
}

.dv-title-bar__side {
  display: flex;
  flex: none;
  gap: 12px;
  align-items: center;
  font-size: 12px;
  color: rgba(216, 243, 255, 0.6);
  white-space: nowrap;
}

/* 主标题 */
.dv-title-bar.is-main {
  height: 64px;
}
.dv-title-bar.is-main .dv-title-bar__center {
  height: 48px;
  min-width: 420px;
  padding: 0 46px;
  clip-path: polygon(22px 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 22px 100%, 0 50%);
}

.dv-title-bar.is-main .dv-title-bar__text {
  font-size: 22px;
  letter-spacing: 0.18em;
}

/* 导航标题 */
.dv-title-bar.is-nav {
  height: 54px;
}

.dv-title-bar.is-nav .dv-title-bar__center {
  min-width: 320px;
  height: 34px;
  clip-path: polygon(10px 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 10px 100%, 0 50%);
  background: linear-gradient(90deg, transparent, var(--dv-title-soft) 30%, var(--dv-title-soft) 70%, transparent);
  border: none;
  box-shadow: inset 0 0 0 1px var(--dv-title-line);
}

.dv-title-bar.is-nav .dv-title-bar__edge {
  display: none;
}

/* 发光标题 */
.dv-title-bar.is-glow {
  height: 48px;
}

.dv-title-bar.is-glow .dv-title-bar__center {
  min-width: 420px;
  height: 38px;
  background: linear-gradient(90deg, transparent, var(--dv-title-soft), var(--dv-title-line), var(--dv-title-soft), transparent);
  border: 1px solid var(--dv-title-line);
  box-shadow:
    0 0 18px var(--dv-title-glow),
    inset 0 0 18px var(--dv-title-soft);
}

.dv-title-bar.is-glow .dv-title-bar__text {
  color: #ffffff;
  text-shadow:
    0 0 10px var(--dv-title-glow),
    0 0 22px var(--dv-title-glow);
}

/* 双翼主标题 */
.dv-title-bar.is-wing {
  height: 68px;
}

.dv-title-bar.is-wing .dv-title-bar__center {
  min-width: 460px;
  height: 46px;
  background: linear-gradient(90deg, transparent, var(--dv-title-soft), transparent);
  border: none;
  border-top: 1px solid var(--dv-title-line);
  border-bottom: 1px solid var(--dv-title-line);
  clip-path: none;
  filter: none;
}

.dv-title-bar.is-wing .dv-title-bar__text {
  font-size: 22px;
  letter-spacing: 0.2em;
}

.dv-title-bar.is-wing .dv-title-bar__line {
  background: linear-gradient(90deg, transparent, var(--dv-title-line));
}

.dv-title-bar.is-wing .dv-title-bar__line.is-right {
  background: linear-gradient(90deg, var(--dv-title-line), transparent);
}

.dv-title-bar.is-wing .dv-title-bar__deco {
  width: 54px;
}

/* 左右标签 */
.dv-title-bar.is-tabs .dv-title-bar__center {
  min-width: 360px;
  height: 34px;
  clip-path: polygon(14px 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 14px 100%, 0 50%);
}

.dv-title-bar.is-tabs .dv-title-bar__side {
  gap: 4px;
}

/* 工具条 */
.dv-title-bar.is-toolbar {
  height: 50px;
}

.dv-title-bar.is-toolbar .dv-title-bar__center {
  min-width: 300px;
  height: 30px;
  background: transparent;
  border: none;
  box-shadow: none;
  clip-path: none;
  filter: none;
}

.dv-title-bar.is-toolbar .dv-title-bar__text {
  font-size: 19px;
  letter-spacing: 0.12em;
}

.dv-title-bar.is-toolbar .dv-title-bar__line {
  opacity: 0.4;
}

/* 菱形标题 */
.dv-title-bar.is-diamond .dv-title-bar__center {
  min-width: 380px;
  height: 38px;
  clip-path: polygon(18px 0, calc(100% - 18px) 0, 100% 50%, calc(100% - 18px) 100%, 18px 100%, 0 50%);
  background: linear-gradient(90deg, transparent, var(--dv-title-soft) 25%, var(--dv-title-soft) 75%, transparent);
  border: none;
  box-shadow: inset 0 0 0 1px var(--dv-title-line);
}

.dv-title-bar.is-diamond .dv-title-bar__deco {
  display: none;
}

.dv-title-bar.is-diamond .dv-title-bar__edge {
  display: none;
}

/* 侧边插槽内容 */
.dv-title-bar__side :deep(span),
.dv-title-bar__side :deep(a) {
  display: inline-flex;
  align-items: center;
  padding: 3px 12px;
  font-size: 12px;
  color: rgba(216, 243, 255, 0.72);
  text-decoration: none;
  background: var(--dv-title-soft);
  border: 1px solid var(--dv-title-line);
  clip-path: polygon(8px 0, 100% 0, 100% 100%, 0 100%, 0 8px);
}

.dv-title-bar__edge {
  position: absolute;
  top: 50%;
  width: 6px;
  height: 6px;
  margin-top: -3px;
  background: var(--dv-title-color);
  transform: rotate(45deg);
  opacity: 0.85;
}

.dv-title-bar__edge.is-left {
  left: 12px;
}

.dv-title-bar__edge.is-right {
  right: 12px;
}

/* 箭头风 */
.dv-title-bar.is-arrow .dv-title-bar__center {
  clip-path: polygon(18px 0, calc(100% - 18px) 0, calc(100% - 6px) 50%, calc(100% - 18px) 100%, 18px 100%, 6px 50%);
  min-width: 260px;
  background: linear-gradient(90deg, transparent, var(--dv-title-soft), transparent);
  border: none;
  box-shadow: inset 0 0 0 1px var(--dv-title-line);
}

.dv-title-bar.is-arrow .dv-title-bar__edge {
  display: none;
}

/* 胶囊风 */
.dv-title-bar.is-capsule .dv-title-bar__center {
  clip-path: none;
  border: 1px solid var(--dv-title-line);
  border-radius: 999px;
  background: linear-gradient(180deg, var(--dv-title-soft), rgba(3, 14, 28, 0.85));
}

/* 纯线条风 */
.dv-title-bar.is-line .dv-title-bar__center {
  background: transparent;
  border: none;
  filter: none;
  clip-path: none;
}

.dv-title-bar.is-line .dv-title-bar__text {
  color: #eafcff;
}

.dv-title-bar.is-line .dv-title-bar__line {
  background: linear-gradient(90deg, transparent, var(--dv-title-color));
}

.dv-title-bar.is-line .dv-title-bar__line.is-right {
  background: linear-gradient(90deg, var(--dv-title-color), transparent);
}

/* 渐变条风 */
.dv-title-bar.is-gradient .dv-title-bar__center {
  width: 100%;
  max-width: 620px;
  clip-path: polygon(0 0, 100% 0, calc(100% - 18px) 100%, 18px 100%);
  background: linear-gradient(90deg, var(--dv-title-soft), var(--dv-title-line), var(--dv-title-soft));
  border: none;
}

.dv-title-bar.is-gradient .dv-title-bar__deco {
  display: none;
}
</style>
