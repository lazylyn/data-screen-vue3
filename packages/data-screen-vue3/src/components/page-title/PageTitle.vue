<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { PageTitleProps } from './types'

defineOptions({ name: 'DvPageTitle' })

const props = withDefaults(defineProps<PageTitleProps>(), {
  title: '智慧城市运行监测中心',
  subtitle: 'CITY OPERATION MONITORING CENTER',
  color: '#00c2ff',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-page-title-color': props.color,
  '--dv-page-title-soft': withAlpha(props.color, 0.16),
  '--dv-page-title-line': withAlpha(props.color, 0.5),
  '--dv-page-title-glow': withAlpha(props.color, 0.4),
}))
</script>

<template>
  <div class="dv-page-title" :style="rootStyle">
    <span class="dv-page-title__wing is-left" aria-hidden="true" />
    <span class="dv-page-title__deco is-left" aria-hidden="true" />

    <div class="dv-page-title__center">
      <h1>{{ title }}</h1>
      <p v-if="subtitle">{{ subtitle }}</p>
    </div>

    <span class="dv-page-title__deco is-right" aria-hidden="true" />
    <span class="dv-page-title__wing is-right" aria-hidden="true" />
  </div>
</template>

<style scoped>
.dv-page-title {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  height: 86px;
  overflow: hidden;
}

.dv-page-title__wing {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--dv-page-title-line));
}

.dv-page-title__wing.is-right {
  background: linear-gradient(90deg, var(--dv-page-title-line), transparent);
}

.dv-page-title__deco {
  position: relative;
  flex: none;
  width: 56px;
  height: 18px;
}

.dv-page-title__deco::before,
.dv-page-title__deco::after {
  position: absolute;
  top: 3px;
  width: 18px;
  height: 10px;
  content: '';
  border-top: 1px solid var(--dv-page-title-color);
  border-bottom: 1px solid var(--dv-page-title-color);
  opacity: 0.65;
}

.dv-page-title__deco.is-left::before {
  left: 0;
}

.dv-page-title__deco.is-left::after {
  left: 22px;
}

.dv-page-title__deco.is-right::before {
  right: 0;
}

.dv-page-title__deco.is-right::after {
  right: 22px;
}

.dv-page-title__center {
  position: relative;
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  justify-content: center;
  min-width: 520px;
  padding: 14px 64px;
  background:
    linear-gradient(180deg, var(--dv-page-title-soft), transparent 70%),
    rgba(4, 14, 28, 0.55);
  border-top: 1px solid var(--dv-page-title-line);
  border-bottom: 1px solid var(--dv-page-title-line);
  clip-path: polygon(26px 0, calc(100% - 26px) 0, 100% 50%, calc(100% - 26px) 100%, 26px 100%, 0 50%);
  box-shadow:
    0 0 24px -6px var(--dv-page-title-glow),
    inset 0 0 24px var(--dv-page-title-soft);
}

.dv-page-title__center h1 {
  margin: 0;
  font-size: 30px;
  font-weight: 700;
  color: #eafcff;
  letter-spacing: 0.2em;
  text-shadow:
    0 0 18px var(--dv-page-title-glow),
    0 0 42px var(--dv-page-title-soft);
  white-space: nowrap;
}

.dv-page-title__center p {
  margin: 0;
  font-size: 10px;
  color: rgba(216, 243, 255, 0.55);
  letter-spacing: 0.32em;
  white-space: nowrap;
}

@media (max-width: 900px) {
  .dv-page-title__center {
    min-width: 0;
    padding: 12px 28px;
  }

  .dv-page-title__center h1 {
    font-size: 20px;
    letter-spacing: 0.1em;
  }

  .dv-page-title__wing,
  .dv-page-title__deco {
    display: none;
  }
}
</style>
