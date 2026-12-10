<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { AuroraBackgroundProps } from './types'

defineOptions({ name: 'DvAuroraBackground' })

const props = withDefaults(defineProps<AuroraBackgroundProps>(), {
  colors: () => ['#00e4ff', '#7b61ff', '#00ffa3'],
  backgroundColor: '#030812',
  speed: 1,
  grid: true,
})

const rootStyle = computed<Record<string, string>>(() => {
  const [first = '#00e4ff', second = '#7b61ff', third = '#00ffa3'] = props.colors
  return {
    '--dv-aurora-1': withAlpha(first, 0.55),
    '--dv-aurora-2': withAlpha(second, 0.5),
    '--dv-aurora-3': withAlpha(third, 0.45),
    '--dv-aurora-time': `${Math.max(6, 14 * props.speed)}s`,
    backgroundColor: props.backgroundColor,
  }
})
</script>

<template>
  <div class="dv-aurora" :style="rootStyle">
    <span class="dv-aurora__blob is-1" aria-hidden="true" />
    <span class="dv-aurora__blob is-2" aria-hidden="true" />
    <span class="dv-aurora__blob is-3" aria-hidden="true" />
    <span v-if="grid" class="dv-aurora__grid" aria-hidden="true" />
    <span class="dv-aurora__vignette" aria-hidden="true" />
    <div class="dv-aurora__content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-aurora {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 120px;
  overflow: hidden;
}

.dv-aurora__blob {
  position: absolute;
  width: 62%;
  aspect-ratio: 1;
  border-radius: 50%;
  filter: blur(70px);
  opacity: 0.75;
  mix-blend-mode: screen;
  will-change: transform;
}

.dv-aurora__blob.is-1 {
  top: -26%;
  left: -10%;
  background: radial-gradient(circle, var(--dv-aurora-1), transparent 68%);
  animation: dv-aurora-float-1 var(--dv-aurora-time) ease-in-out infinite alternate;
}

.dv-aurora__blob.is-2 {
  top: 4%;
  right: -16%;
  background: radial-gradient(circle, var(--dv-aurora-2), transparent 68%);
  animation: dv-aurora-float-2 var(--dv-aurora-time) ease-in-out infinite alternate;
}

.dv-aurora__blob.is-3 {
  bottom: -32%;
  left: 24%;
  background: radial-gradient(circle, var(--dv-aurora-3), transparent 68%);
  animation: dv-aurora-float-3 var(--dv-aurora-time) ease-in-out infinite alternate;
}

.dv-aurora__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0, 228, 255, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 228, 255, 0.05) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse at 50% 45%, #000 25%, transparent 80%);
}

.dv-aurora__vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at center, transparent 35%, rgba(0, 3, 10, 0.65) 100%);
  pointer-events: none;
}

.dv-aurora__content {
  position: relative;
  z-index: 2;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
}

@keyframes dv-aurora-float-1 {
  0% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  100% {
    transform: translate3d(12%, 10%, 0) scale(1.18);
  }
}

@keyframes dv-aurora-float-2 {
  0% {
    transform: translate3d(0, 0, 0) scale(1.05);
  }
  100% {
    transform: translate3d(-14%, 8%, 0) scale(0.9);
  }
}

@keyframes dv-aurora-float-3 {
  0% {
    transform: translate3d(0, 0, 0) scale(0.95);
  }
  100% {
    transform: translate3d(10%, -12%, 0) scale(1.2);
  }
}
</style>
