<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { BannerTitleProps } from './types'

defineOptions({ name: 'DvBannerTitle' })

const props = withDefaults(defineProps<BannerTitleProps>(), {
  title: '某某项目数据可视化大屏',
  subtitle: '',
  variant: 'neon',
  color: '#00c2ff',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-banner-color': props.color,
  '--dv-banner-soft': withAlpha(props.color, 0.16),
  '--dv-banner-line': withAlpha(props.color, 0.5),
  '--dv-banner-glow': withAlpha(props.color, 0.4),
}))
</script>

<template>
  <div class="dv-banner-title" :class="`is-${variant}`" :style="rootStyle">
    <span class="dv-banner-title__side is-left" aria-hidden="true" />
    <span class="dv-banner-title__side is-right" aria-hidden="true" />

    <div class="dv-banner-title__center">
      <h1>{{ title }}</h1>
      <p v-if="subtitle">{{ subtitle }}</p>
    </div>
  </div>
</template>

<style scoped>
.dv-banner-title {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  min-height: 76px;
  padding: 0 24px;
  overflow: hidden;
}

.dv-banner-title__side {
  position: absolute;
  top: 50%;
  width: calc(50% - 320px);
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--dv-banner-line));
}

.dv-banner-title__side.is-left {
  left: 24px;
}

.dv-banner-title__side.is-right {
  right: 24px;
  background: linear-gradient(90deg, var(--dv-banner-line), transparent);
}

.dv-banner-title__center {
  position: relative;
  z-index: 1;
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  justify-content: center;
  min-width: 460px;
  padding: 12px 54px;
}

.dv-banner-title__center h1 {
  margin: 0;
  font-size: 26px;
  font-weight: 700;
  color: #f2feff;
  letter-spacing: 0.16em;
  white-space: nowrap;
  text-shadow: 0 0 18px var(--dv-banner-glow);
}

.dv-banner-title__center p {
  margin: 0;
  font-size: 9px;
  color: rgba(216, 243, 255, 0.5);
  letter-spacing: 0.26em;
  white-space: nowrap;
}

/* 双线 */
.dv-banner-title.is-line .dv-banner-title__center {
  background: rgba(3, 12, 24, 0.7);
  border-top: 1px solid var(--dv-banner-line);
  border-bottom: 1px solid var(--dv-banner-line);
  clip-path: polygon(24px 0, calc(100% - 24px) 0, 100% 50%, calc(100% - 24px) 100%, 24px 100%, 0 50%);
}

.dv-banner-title.is-line .dv-banner-title__center h1 {
  font-size: 22px;
}

/* 霓虹 */
.dv-banner-title.is-neon .dv-banner-title__center {
  background:
    linear-gradient(180deg, var(--dv-banner-soft), transparent 70%),
    linear-gradient(90deg, transparent, var(--dv-banner-soft), transparent);
  border-top: 1px solid var(--dv-banner-line);
  border-bottom: 1px solid var(--dv-banner-line);
  clip-path: polygon(18px 0, calc(100% - 18px) 0, 100% 50%, calc(100% - 18px) 100%, 18px 100%, 0 50%);
  box-shadow: 0 0 28px -6px var(--dv-banner-glow);
}

.dv-banner-title.is-neon .dv-banner-title__center h1 {
  text-shadow:
    0 0 12px var(--dv-banner-glow),
    0 0 36px var(--dv-banner-soft);
}

/* 切角 */
.dv-banner-title.is-notch .dv-banner-title__center {
  position: relative;
  background: rgba(3, 12, 24, 0.82);
  clip-path: polygon(36px 0, calc(100% - 36px) 0, 100% 100%, 0 100%);
  border-bottom: 2px solid var(--dv-banner-color);
}

.dv-banner-title.is-notch .dv-banner-title__center h1 {
  font-size: 23px;
}

/* 发光下划线 */
.dv-banner-title.is-glow .dv-banner-title__center {
  background: transparent;
  padding-bottom: 16px;
}

.dv-banner-title.is-glow .dv-banner-title__center::after {
  position: absolute;
  bottom: 4px;
  left: 50%;
  width: 70%;
  height: 2px;
  content: '';
  background: linear-gradient(90deg, transparent, var(--dv-banner-color), transparent);
  box-shadow: 0 0 12px var(--dv-banner-glow);
  transform: translateX(-50%);
}

.dv-banner-title.is-glow .dv-banner-title__center {
  position: relative;
}

.dv-banner-title.is-glow .dv-banner-title__center h1 {
  font-size: 24px;
}

@media (max-width: 900px) {
  .dv-banner-title__center {
    min-width: 0;
    padding: 10px 20px;
  }

  .dv-banner-title__center h1 {
    font-size: 18px;
    letter-spacing: 0.08em;
  }

  .dv-banner-title__side {
    display: none;
  }
}
</style>
