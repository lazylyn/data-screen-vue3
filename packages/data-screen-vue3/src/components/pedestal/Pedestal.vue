<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { PedestalProps } from './types'

defineOptions({ name: 'DvPedestal' })

const props = withDefaults(defineProps<PedestalProps>(), {
  variant: 'orb',
  size: 120,
  color: '#00c2ff',
  label: '',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-pedestal-color': props.color,
  '--dv-pedestal-soft': withAlpha(props.color, 0.2),
  '--dv-pedestal-line': withAlpha(props.color, 0.6),
  '--dv-pedestal-glow': withAlpha(props.color, 0.45),
  '--dv-pedestal-size': `${Math.max(64, props.size)}px`,
}))
</script>

<template>
  <div class="dv-pedestal" :class="`is-${variant}`" :style="rootStyle">
    <div class="dv-pedestal__stage">
      <span class="dv-pedestal__beam" aria-hidden="true" />
      <span class="dv-pedestal__ring is-outer" aria-hidden="true" />
      <span class="dv-pedestal__ring is-inner" aria-hidden="true" />
      <span class="dv-pedestal__disc" aria-hidden="true" />
      <span class="dv-pedestal__glow" aria-hidden="true" />
      <div class="dv-pedestal__content">
        <slot />
      </div>
    </div>
    <span v-if="label" class="dv-pedestal__label">{{ label }}</span>
  </div>
</template>

<style scoped>
.dv-pedestal {
  display: inline-flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  user-select: none;
}

.dv-pedestal__stage {
  position: relative;
  width: calc(var(--dv-pedestal-size) * 1.5);
  height: calc(var(--dv-pedestal-size) * 1.1);
}

.dv-pedestal__beam {
  position: absolute;
  bottom: 22%;
  left: 50%;
  width: 46%;
  height: 58%;
  background: linear-gradient(180deg, transparent, var(--dv-pedestal-soft));
  filter: blur(8px);
  transform: translateX(-50%);
}

.dv-pedestal__ring {
  position: absolute;
  bottom: 12%;
  left: 50%;
  border: 1px solid var(--dv-pedestal-line);
  border-radius: 50%;
  box-shadow: 0 0 12px var(--dv-pedestal-glow);
  transform: translateX(-50%);
}

.dv-pedestal__ring.is-outer {
  width: 100%;
  height: 36%;
  opacity: 0.8;
}

.dv-pedestal__ring.is-inner {
  bottom: 18%;
  width: 68%;
  height: 24%;
  border-color: var(--dv-pedestal-soft);
  opacity: 0.9;
}

.dv-pedestal__disc {
  position: absolute;
  bottom: 14%;
  left: 50%;
  width: 82%;
  height: 28%;
  background:
    radial-gradient(ellipse at 50% 35%, var(--dv-pedestal-soft), rgba(4, 14, 28, 0.9) 70%),
    rgba(4, 14, 28, 0.8);
  border: 1px solid var(--dv-pedestal-line);
  border-radius: 50%;
  box-shadow:
    0 10px 24px -8px var(--dv-pedestal-glow),
    inset 0 0 14px var(--dv-pedestal-soft);
  transform: translateX(-50%);
}

.dv-pedestal__glow {
  position: absolute;
  bottom: 8%;
  left: 50%;
  width: 90%;
  height: 24%;
  background: var(--dv-pedestal-glow);
  border-radius: 50%;
  filter: blur(16px);
  opacity: 0.8;
  transform: translateX(-50%);
}

.dv-pedestal__content {
  position: absolute;
  bottom: 32%;
  left: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52%;
  aspect-ratio: 1;
  color: var(--dv-pedestal-color);
  transform: translateX(-50%);
}

.dv-pedestal__label {
  font-size: 12px;
  color: rgba(216, 243, 255, 0.72);
  white-space: nowrap;
}

/* 半球 */
.dv-pedestal.is-dome .dv-pedestal__disc {
  height: 40%;
  border-radius: 50% 50% 45% 45% / 90% 90% 20% 20%;
  background:
    radial-gradient(ellipse at 50% 10%, var(--dv-pedestal-soft), transparent 60%),
    linear-gradient(180deg, rgba(4, 30, 55, 0.95), rgba(4, 14, 28, 0.95));
}

.dv-pedestal.is-dome .dv-pedestal__content {
  bottom: 44%;
}

/* 六边形 */
.dv-pedestal.is-hex .dv-pedestal__disc {
  width: 78%;
  height: 30%;
  background: linear-gradient(180deg, var(--dv-pedestal-soft), rgba(4, 14, 28, 0.9));
  border: none;
  border-radius: 0;
  clip-path: polygon(16% 0, 84% 0, 100% 50%, 84% 100%, 16% 100%, 0 50%);
  box-shadow: 0 0 18px var(--dv-pedestal-glow);
}

.dv-pedestal.is-hex .dv-pedestal__ring {
  border-radius: 0;
  clip-path: polygon(16% 0, 84% 0, 100% 50%, 84% 100%, 16% 100%, 0 50%);
}

/* 双环 */
.dv-pedestal.is-ring .dv-pedestal__disc {
  background: transparent;
  border-width: 2px;
}

.dv-pedestal.is-ring .dv-pedestal__ring.is-outer {
  width: 118%;
  height: 42%;
  border-width: 2px;
  opacity: 1;
}

.dv-pedestal.is-ring .dv-pedestal__ring.is-inner {
  width: 86%;
  height: 30%;
  border-width: 1px;
}

.dv-pedestal.is-ring .dv-pedestal__beam {
  opacity: 0.7;
}
</style>
