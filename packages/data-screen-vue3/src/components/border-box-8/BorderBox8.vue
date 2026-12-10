<script setup lang="ts">
import { computed } from 'vue'
import type { BorderBoxProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvBorderBox8' })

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
    '--dv-border-glow': withAlpha(first, 0.5),
    '--dv-border-soft': withAlpha(first, 0.14),
    backgroundColor: props.backgroundColor,
  }
})

const corners = ['tl', 'tr', 'bl', 'br'] as const
</script>

<template>
  <div class="dv-border-box-8" :style="rootStyle">
    <span class="dv-border-box-8__edge is-top" aria-hidden="true" />
    <span class="dv-border-box-8__edge is-bottom" aria-hidden="true" />
    <span class="dv-border-box-8__edge is-left" aria-hidden="true" />
    <span class="dv-border-box-8__edge is-right" aria-hidden="true" />
    <svg
      v-for="corner in corners"
      :key="corner"
      class="dv-border-box-8__corner"
      :class="`is-${corner}`"
      viewBox="0 0 60 60"
      fill="none"
      aria-hidden="true"
    >
      <path d="M2 60V2h58" stroke="var(--dv-border-color)" stroke-width="2" />
      <path d="M2 26 26 2" stroke="var(--dv-border-color-2)" stroke-width="1" opacity="0.6" />
    </svg>
    <div class="dv-border-box-8__content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-border-box-8 {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, var(--dv-border-soft), transparent 35%);
  box-shadow: inset 0 0 22px var(--dv-border-soft);
}

.dv-border-box-8__edge {
  position: absolute;
  background: var(--dv-border-soft);
  pointer-events: none;
}

.dv-border-box-8__edge.is-top,
.dv-border-box-8__edge.is-bottom {
  right: 56px;
  left: 56px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--dv-border-color), transparent);
  opacity: 0.45;
}

.dv-border-box-8__edge.is-top {
  top: 0;
}

.dv-border-box-8__edge.is-bottom {
  bottom: 0;
}

.dv-border-box-8__edge.is-left,
.dv-border-box-8__edge.is-right {
  top: 56px;
  bottom: 56px;
  width: 1px;
  background: linear-gradient(180deg, transparent, var(--dv-border-color), transparent);
  opacity: 0.35;
}

.dv-border-box-8__edge.is-left {
  left: 0;
}

.dv-border-box-8__edge.is-right {
  right: 0;
}

.dv-border-box-8__corner {
  position: absolute;
  width: 58px;
  height: 58px;
  filter: drop-shadow(0 0 5px var(--dv-border-glow));
  pointer-events: none;
}

.dv-border-box-8__corner.is-tl {
  top: 0;
  left: 0;
}

.dv-border-box-8__corner.is-tr {
  top: 0;
  right: 0;
  transform: scaleX(-1);
}

.dv-border-box-8__corner.is-bl {
  bottom: 0;
  left: 0;
  transform: scaleY(-1);
}

.dv-border-box-8__corner.is-br {
  right: 0;
  bottom: 0;
  transform: scale(-1);
}

.dv-border-box-8__content {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 14px;
  overflow: hidden;
}
</style>
