<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { LoadingProps } from './types'

defineOptions({ name: 'DvLoading' })

const props = withDefaults(defineProps<LoadingProps>(), {
  loading: true,
  text: '加载中...',
  size: 36,
  color: '#00c2ff',
  background: 'rgba(5, 11, 24, 0.6)',
  overlay: false,
  fullscreen: false,
})

const spinnerStyle = computed<Record<string, string>>(() => ({
  width: `${props.size}px`,
  height: `${props.size}px`,
  borderColor: withAlpha(props.color, 0.18),
  borderTopColor: props.color,
  boxShadow: `0 0 18px ${withAlpha(props.color, 0.25)}`,
}))

const textStyle = computed<Record<string, string>>(() => ({
  color: props.color,
}))
</script>

<template>
  <Teleport to="body" :disabled="!fullscreen">
    <div
      v-if="loading"
      class="dv-loading"
      :class="{ 'is-overlay': overlay, 'is-fullscreen': fullscreen }"
      :style="{ backgroundColor: background }"
      role="status"
      aria-live="polite"
    >
      <span class="dv-loading__spinner" :style="spinnerStyle" aria-hidden="true" />
      <span v-if="text" class="dv-loading__text" :style="textStyle">{{ text }}</span>
    </div>
  </Teleport>
</template>

<style scoped>
.dv-loading {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 60px;
  padding: 16px;
  color: #cfe8ff;
}

.dv-loading.is-overlay {
  position: absolute;
  inset: 0;
  z-index: 10;
}

.dv-loading.is-fullscreen {
  position: fixed;
  inset: 0;
  z-index: 5000;
}

.dv-loading__spinner {
  display: block;
  border-style: solid;
  border-width: 2px;
  border-radius: 50%;
  animation: dv-loading-spin 0.9s linear infinite;
}

.dv-loading__text {
  font-size: 12px;
  letter-spacing: 0.08em;
  text-shadow: 0 0 10px rgba(0, 194, 255, 0.35);
}

@keyframes dv-loading-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
