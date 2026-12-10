<script setup lang="ts">
import { computed } from 'vue'
import type { BorderBoxProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvBorderBox10' })

const props = withDefaults(defineProps<BorderBoxProps>(), {
  color: () => ['#00c2ff', '#00c2ff'],
  backgroundColor: 'transparent',
})

const rootStyle = computed<Record<string, string>>(() => {
  const first = props.color[0] ?? '#00c2ff'
  const second = props.color[1] ?? first
  return {
    '--dv-border-color': first,
    '--dv-border-color-2': second,
    '--dv-border-glow': withAlpha(first, 0.55),
    '--dv-border-soft': withAlpha(first, 0.14),
    backgroundColor: props.backgroundColor,
  }
})
</script>

<template>
  <div class="dv-border-box-10" :style="rootStyle">
    <span v-for="corner in ['tl', 'tr', 'bl', 'br']" :key="corner" class="dv-border-box-10__corner" :class="`is-${corner}`" aria-hidden="true" />
    <span class="dv-border-box-10__scan" aria-hidden="true" />
    <div class="dv-border-box-10__content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-border-box-10 {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border: 1px solid var(--dv-border-soft);
  overflow: hidden;
  background: linear-gradient(180deg, var(--dv-border-soft), transparent 30%);
}

.dv-border-box-10__corner {
  position: absolute;
  z-index: 2;
  width: 40px;
  height: 40px;
  border-color: var(--dv-border-color);
  border-style: solid;
  filter: drop-shadow(0 0 5px var(--dv-border-glow));
  pointer-events: none;
}

.dv-border-box-10__corner.is-tl {
  top: -1px;
  left: -1px;
  border-width: 2px 0 0 2px;
}

.dv-border-box-10__corner.is-tr {
  top: -1px;
  right: -1px;
  border-width: 2px 2px 0 0;
}

.dv-border-box-10__corner.is-bl {
  bottom: -1px;
  left: -1px;
  border-width: 0 0 2px 2px;
}

.dv-border-box-10__corner.is-br {
  right: -1px;
  bottom: -1px;
  border-width: 0 2px 2px 0;
}

.dv-border-box-10__scan {
  position: absolute;
  top: 0;
  right: 8%;
  left: 8%;
  z-index: 1;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--dv-border-color), transparent);
  box-shadow: 0 0 12px var(--dv-border-glow);
  opacity: 0;
  pointer-events: none;
  animation: dv-border-box-10-scan 4.2s ease-in-out infinite;
}

.dv-border-box-10__content {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 14px;
  overflow: hidden;
}

@keyframes dv-border-box-10-scan {
  0% {
    top: 0;
    opacity: 0;
  }
  12% {
    opacity: 1;
  }
  88% {
    opacity: 1;
  }
  100% {
    top: calc(100% - 2px);
    opacity: 0;
  }
}
</style>
