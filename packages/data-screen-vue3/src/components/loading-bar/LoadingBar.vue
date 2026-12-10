<script setup lang="ts">
import { computed } from 'vue'
import { clamp } from '../../shared/format'
import { withAlpha } from '../../shared/color'
import type { LoadingBarProps } from './types'

defineOptions({ name: 'DvLoadingBar' })

const props = withDefaults(defineProps<LoadingBarProps>(), {
  value: 0,
  indeterminate: false,
  color: '#00c2ff',
  height: 6,
  text: '',
})

const percent = computed(() => clamp(Number(props.value) || 0, 0, 100))

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-loading-color': props.color,
  '--dv-loading-soft': withAlpha(props.color, 0.16),
  '--dv-loading-glow': withAlpha(props.color, 0.5),
  '--dv-loading-height': `${Math.max(2, props.height)}px`,
}))
</script>

<template>
  <div class="dv-loading-bar" :style="rootStyle" role="progressbar" :aria-valuenow="indeterminate ? undefined : percent" aria-valuemin="0" aria-valuemax="100">
    <div class="dv-loading-bar__track">
      <span
        class="dv-loading-bar__fill"
        :class="{ 'is-indeterminate': indeterminate }"
        :style="{ width: indeterminate ? undefined : `${percent}%` }"
      />
    </div>
    <span v-if="text" class="dv-loading-bar__text">{{ text }}</span>
  </div>
</template>

<style scoped>
.dv-loading-bar {
  display: flex;
  gap: 12px;
  align-items: center;
  width: 100%;
}

.dv-loading-bar__track {
  position: relative;
  flex: 1;
  height: var(--dv-loading-height);
  overflow: hidden;
  background: var(--dv-loading-soft);
  border-radius: 999px;
}

.dv-loading-bar__fill {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, var(--dv-loading-soft), var(--dv-loading-color));
  border-radius: inherit;
  box-shadow: 0 0 10px var(--dv-loading-glow);
  transition: width 0.35s ease;
}

.dv-loading-bar__fill.is-indeterminate {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 38%;
  animation: dv-loading-bar-run 1.4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}

.dv-loading-bar__text {
  flex: none;
  font-size: 11px;
  color: var(--dv-loading-color);
  font-variant-numeric: tabular-nums;
}

@keyframes dv-loading-bar-run {
  0% {
    left: -40%;
  }
  100% {
    left: 100%;
  }
}
</style>
