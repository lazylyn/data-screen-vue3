<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { PlateProps } from './types'

defineOptions({ name: 'DvPlate' })

const props = withDefaults(defineProps<PlateProps>(), {
  text: '滨江宝龙广场',
  color: '#00c2ff',
  width: 128,
  active: false,
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-plate-color': props.color,
  '--dv-plate-soft': withAlpha(props.color, 0.12),
  '--dv-plate-line': withAlpha(props.color, 0.65),
  '--dv-plate-glow': withAlpha(props.color, 0.45),
  '--dv-plate-width': `${Math.max(72, props.width)}px`,
}))
</script>

<template>
  <div class="dv-plate" :class="{ 'is-active': active }" :style="rootStyle">
    <div class="dv-plate__box">
      <span v-for="corner in ['tl', 'tr', 'bl', 'br']" :key="corner" class="dv-plate__corner" :class="`is-${corner}`" aria-hidden="true" />
      <slot>
        <span class="dv-plate__text">{{ text }}</span>
      </slot>
    </div>
  </div>
</template>

<style scoped>
.dv-plate {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  user-select: none;
}

.dv-plate__box {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: var(--dv-plate-width);
  height: 40px;
  padding: 0 16px;
  overflow: hidden;
  background:
    linear-gradient(180deg, var(--dv-plate-soft), transparent 55%),
    rgba(3, 12, 24, 0.55);
  border: 1.5px solid var(--dv-plate-line);
  border-radius: 3px;
  box-shadow:
    0 0 12px -2px var(--dv-plate-glow),
    inset 0 0 14px var(--dv-plate-soft);
}

.dv-plate__box::after {
  position: absolute;
  right: 12%;
  bottom: 0;
  left: 12%;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--dv-plate-color), transparent);
  content: '';
  opacity: 0.8;
}

.dv-plate__corner {
  position: absolute;
  width: 8px;
  height: 8px;
  border-color: var(--dv-plate-color);
  border-style: solid;
  opacity: 0.9;
  pointer-events: none;
}

.dv-plate__corner.is-tl {
  top: 2px;
  left: 2px;
  border-width: 1px 0 0 1px;
}

.dv-plate__corner.is-tr {
  top: 2px;
  right: 2px;
  border-width: 1px 1px 0 0;
}

.dv-plate__corner.is-bl {
  bottom: 2px;
  left: 2px;
  border-width: 0 0 1px 1px;
}

.dv-plate__corner.is-br {
  right: 2px;
  bottom: 2px;
  border-width: 0 1px 1px 0;
}

.dv-plate__text {
  position: relative;
  z-index: 2;
  overflow: hidden;
  font-size: 13px;
  font-weight: 500;
  color: #eafcff;
  letter-spacing: 0.08em;
  text-align: center;
  text-overflow: ellipsis;
  text-shadow: 0 0 8px rgba(0, 0, 0, 0.8);
  white-space: nowrap;
}

.dv-plate.is-active .dv-plate__box {
  box-shadow:
    0 0 20px -2px var(--dv-plate-glow),
    inset 0 0 20px var(--dv-plate-soft);
  animation: dv-plate-breathe 2.4s ease-in-out infinite;
}

.dv-plate.is-active .dv-plate__text {
  color: var(--dv-plate-color);
  text-shadow: 0 0 10px var(--dv-plate-glow);
}

@keyframes dv-plate-breathe {
  0%,
  100% {
    filter: brightness(1);
  }
  50% {
    filter: brightness(1.25);
  }
}
</style>
