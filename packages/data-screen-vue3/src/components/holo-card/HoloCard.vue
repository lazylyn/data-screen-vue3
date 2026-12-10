<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { HoloCardProps } from './types'

defineOptions({ name: 'DvHoloCard' })

const props = withDefaults(defineProps<HoloCardProps>(), {
  title: '',
  color: '#00e4ff',
  color2: '#7b61ff',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-holo-color': props.color,
  '--dv-holo-color-2': props.color2,
  '--dv-holo-soft': withAlpha(props.color, 0.14),
  '--dv-holo-glow': withAlpha(props.color, 0.4),
}))
</script>

<template>
  <div class="dv-holo-card" :style="rootStyle">
    <span class="dv-holo-card__aura" aria-hidden="true" />
    <span class="dv-holo-card__scan" aria-hidden="true" />
    <span class="dv-holo-card__grid" aria-hidden="true" />

    <div class="dv-holo-card__inner">
      <header v-if="title || $slots.title" class="dv-holo-card__head">
        <slot name="title">{{ title }}</slot>
      </header>
      <div class="dv-holo-card__content">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.dv-holo-card {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 120px;
  overflow: hidden;
  background: #030a14;
  border-radius: 18px;
  box-shadow:
    0 0 26px -8px var(--dv-holo-glow),
    inset 0 0 26px rgba(0, 0, 0, 0.4);
}

.dv-holo-card__aura {
  position: absolute;
  inset: -70%;
  background: conic-gradient(
    from 0deg,
    transparent 0deg,
    var(--dv-holo-color) 40deg,
    transparent 90deg,
    transparent 180deg,
    var(--dv-holo-color-2) 220deg,
    transparent 280deg,
    transparent 360deg
  );
  animation: dv-holo-spin 9s linear infinite;
  opacity: 0.9;
}

.dv-holo-card__inner {
  position: absolute;
  inset: 1px;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-sizing: border-box;
  padding: 18px;
  overflow: hidden;
  background:
    radial-gradient(circle at 16% 0%, var(--dv-holo-soft), transparent 52%),
    linear-gradient(180deg, rgba(7, 24, 44, 0.94), rgba(3, 10, 20, 0.96));
  border-radius: 17px;
}

.dv-holo-card__grid {
  position: absolute;
  inset: 1px;
  z-index: 3;
  background-image:
    linear-gradient(rgba(0, 228, 255, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 228, 255, 0.05) 1px, transparent 1px);
  background-size: 26px 26px;
  mask-image: linear-gradient(180deg, #000, transparent 75%);
  border-radius: 17px;
  pointer-events: none;
}

.dv-holo-card__scan {
  position: absolute;
  right: 0;
  left: 0;
  z-index: 4;
  height: 90px;
  background: linear-gradient(180deg, transparent, var(--dv-holo-soft), transparent);
  opacity: 0.7;
  pointer-events: none;
  animation: dv-holo-scan 5.5s ease-in-out infinite;
}

.dv-holo-card__head {
  position: relative;
  z-index: 5;
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 13px;
  font-weight: 600;
  color: var(--dv-holo-color);
  letter-spacing: 0.12em;
  text-shadow: 0 0 10px var(--dv-holo-glow);
}

.dv-holo-card__head::before {
  width: 3px;
  height: 14px;
  background: var(--dv-holo-color);
  border-radius: 2px;
  box-shadow: 0 0 8px var(--dv-holo-glow);
  content: '';
}

.dv-holo-card__content {
  position: relative;
  z-index: 5;
  flex: 1;
  min-height: 0;
  color: #d8f3ff;
}

@keyframes dv-holo-spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes dv-holo-scan {
  0% {
    top: -90px;
    opacity: 0;
  }
  15% {
    opacity: 0.8;
  }
  85% {
    opacity: 0.8;
  }
  100% {
    top: 100%;
    opacity: 0;
  }
}
</style>
