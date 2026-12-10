<script setup lang="ts">
import { computed } from 'vue'
import type { BorderBoxProps } from '../../shared/types'
import { withAlpha } from '../../shared/color'

defineOptions({ name: 'DvBorderBox1' })

const props = withDefaults(defineProps<BorderBoxProps>(), {
  color: () => ['#00c2ff', '#00c2ff'],
  backgroundColor: 'transparent',
})

const palette = computed(() => {
  const first = props.color[0] ?? '#00c2ff'
  return {
    first,
    second: props.color[1] ?? first,
  }
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-border-color': palette.value.first,
  '--dv-border-color-2': palette.value.second,
  '--dv-border-glow': withAlpha(palette.value.first, 0.45),
  '--dv-border-soft': withAlpha(palette.value.first, 0.16),
  backgroundColor: props.backgroundColor,
}))

const corners = ['tl', 'tr', 'bl', 'br'] as const
</script>

<template>
  <div class="dv-border-box-1" :style="rootStyle">
    <span v-for="corner in corners" :key="corner" class="dv-border-box-1__corner" :class="`is-${corner}`" aria-hidden="true" />
    <div class="dv-border-box-1__content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-border-box-1 {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border: 1px solid var(--dv-border-soft);
  background-image:
    radial-gradient(circle at 0 0, var(--dv-border-soft), transparent 32%),
    radial-gradient(circle at 100% 100%, var(--dv-border-soft), transparent 32%);
  box-shadow: inset 0 0 18px var(--dv-border-soft);
}

.dv-border-box-1__corner {
  position: absolute;
  width: 16px;
  height: 16px;
  border-color: var(--dv-border-color);
  border-style: solid;
  filter: drop-shadow(0 0 4px var(--dv-border-glow));
  pointer-events: none;
}

.dv-border-box-1__corner.is-tl {
  top: -1px;
  left: -1px;
  border-width: 2px 0 0 2px;
}

.dv-border-box-1__corner.is-tr {
  top: -1px;
  right: -1px;
  border-width: 2px 2px 0 0;
}

.dv-border-box-1__corner.is-bl {
  bottom: -1px;
  left: -1px;
  border-width: 0 0 2px 2px;
}

.dv-border-box-1__corner.is-br {
  right: -1px;
  bottom: -1px;
  border-width: 0 2px 2px 0;
}

.dv-border-box-1__content {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 10px;
  overflow: hidden;
}
</style>
