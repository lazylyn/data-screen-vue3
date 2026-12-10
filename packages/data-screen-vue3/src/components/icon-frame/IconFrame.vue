<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { IconFrameProps } from './types'

defineOptions({ name: 'DvIconFrame' })

const props = withDefaults(defineProps<IconFrameProps>(), {
  label: '',
  variant: 'pedestal',
  size: 110,
  color: '#00c2ff',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-icon-size': `${Math.max(56, props.size)}px`,
  '--dv-icon-color': props.color,
  '--dv-icon-soft': withAlpha(props.color, 0.18),
  '--dv-icon-glow': withAlpha(props.color, 0.45),
  '--dv-icon-line': withAlpha(props.color, 0.65),
}))
</script>

<template>
  <div class="dv-icon-frame" :class="`is-${variant}`" :style="rootStyle">
    <div class="dv-icon-frame__stage">
      <span class="dv-icon-frame__base is-back" aria-hidden="true" />
      <span class="dv-icon-frame__base is-mid" aria-hidden="true" />
      <span class="dv-icon-frame__base is-front" aria-hidden="true" />
      <span class="dv-icon-frame__halo" aria-hidden="true" />

      <div class="dv-icon-frame__icon">
        <slot>
          <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <path
              d="M14 30h18a7 7 0 0 0 1.4-13.86A10 10 0 0 0 14 17.5 6.25 6.25 0 0 0 14 30Z"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linejoin="round"
            />
            <path d="M20 34.5h8M23 39h2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
          </svg>
        </slot>
      </div>
    </div>

    <span v-if="label" class="dv-icon-frame__label">{{ label }}</span>
  </div>
</template>

<style scoped>
.dv-icon-frame {
  display: inline-flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  justify-content: center;
  width: calc(var(--dv-icon-size) * 1.15);
  color: var(--dv-icon-color);
}

.dv-icon-frame__stage {
  position: relative;
  width: calc(var(--dv-icon-size) * 1.15);
  height: calc(var(--dv-icon-size) * 1.2);
}

.dv-icon-frame__base {
  position: absolute;
  left: 50%;
  border: 1px solid var(--dv-icon-line);
  border-radius: 50%;
  background: radial-gradient(ellipse at 50% 40%, var(--dv-icon-soft), transparent 70%);
  box-shadow:
    0 0 14px var(--dv-icon-glow),
    inset 0 0 10px var(--dv-icon-soft);
  transform: translateX(-50%);
}

.dv-icon-frame__base.is-back {
  bottom: 18%;
  width: 66%;
  height: 18%;
  opacity: 0.45;
}

.dv-icon-frame__base.is-mid {
  bottom: 12%;
  width: 82%;
  height: 22%;
  opacity: 0.7;
}

.dv-icon-frame__base.is-front {
  bottom: 5%;
  width: 100%;
  height: 28%;
  background:
    radial-gradient(ellipse at 50% 35%, var(--dv-icon-soft), transparent 68%),
    rgba(3, 12, 24, 0.6);
}

.dv-icon-frame__halo {
  position: absolute;
  bottom: 12%;
  left: 50%;
  width: 62%;
  height: 16%;
  background: var(--dv-icon-glow);
  border-radius: 50%;
  filter: blur(14px);
  opacity: 0.8;
  transform: translateX(-50%);
}

.dv-icon-frame__icon {
  position: absolute;
  bottom: 30%;
  left: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  width: calc(var(--dv-icon-size) * 0.54);
  height: calc(var(--dv-icon-size) * 0.54);
  padding: 10px;
  color: #eafcff;
  background:
    radial-gradient(circle at 35% 30%, var(--dv-icon-soft), transparent 58%),
    linear-gradient(180deg, rgba(10, 40, 70, 0.95), rgba(4, 16, 32, 0.95));
  border: 1px solid var(--dv-icon-line);
  border-radius: 22%;
  box-shadow:
    0 0 18px var(--dv-icon-glow),
    inset 0 0 16px var(--dv-icon-soft);
  transform: translateX(-50%);
  filter: drop-shadow(0 0 8px var(--dv-icon-glow));
}

.dv-icon-frame__icon :deep(svg) {
  width: 100%;
  height: 100%;
}

.dv-icon-frame__label {
  font-size: 12px;
  color: rgba(216, 243, 255, 0.78);
  letter-spacing: 0.06em;
  white-space: nowrap;
}

/* 六边形 */
.dv-icon-frame.is-hex .dv-icon-frame__icon {
  border: none;
  border-radius: 0;
  clip-path: polygon(50% 0, 94% 25%, 94% 75%, 50% 100%, 6% 75%, 6% 25%);
  background:
    radial-gradient(circle at 35% 30%, var(--dv-icon-soft), transparent 58%),
    linear-gradient(180deg, rgba(10, 50, 86, 0.98), rgba(4, 18, 34, 0.98));
  box-shadow: none;
}

.dv-icon-frame.is-hex .dv-icon-frame__halo {
  filter: blur(18px);
}

/* 圆环 */
.dv-icon-frame.is-circle .dv-icon-frame__icon {
  border-radius: 50%;
  border-width: 2px;
}

.dv-icon-frame.is-circle .dv-icon-frame__base.is-front {
  width: 92%;
  height: 24%;
}
</style>
