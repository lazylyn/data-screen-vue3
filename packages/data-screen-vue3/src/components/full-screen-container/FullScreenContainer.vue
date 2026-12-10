<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { FullScreenContainerProps } from './types'

defineOptions({ name: 'DvFullScreenContainer' })

const props = withDefaults(defineProps<FullScreenContainerProps>(), {
  width: 1920,
  height: 1080,
  backgroundColor: '#0a1022',
  autoScale: true,
})

const containerRef = ref<HTMLDivElement | null>(null)
const scale = ref(1)

let observer: ResizeObserver | null = null

function updateScale(): void {
  if (!props.autoScale) {
    scale.value = 1
    return
  }
  const element = containerRef.value
  if (!element) return
  const { width, height } = element.getBoundingClientRect()
  if (!width || !height) return
  scale.value = Math.min(width / props.width, height / props.height)
}

onMounted(() => {
  if (!props.autoScale) return
  updateScale()
  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(updateScale)
    if (containerRef.value) observer.observe(containerRef.value)
  }
  window.addEventListener('resize', updateScale)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
  window.removeEventListener('resize', updateScale)
})
</script>

<template>
  <div
    ref="containerRef"
    class="dv-full-screen-container"
    :style="{ backgroundColor }"
  >
    <div
      class="dv-full-screen-container__screen"
      :style="{
        width: `${width}px`,
        height: `${height}px`,
        transform: autoScale ? `scale(${scale})` : undefined,
      }"
    >
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-full-screen-container {
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

.dv-full-screen-container__screen {
  position: relative;
  flex: none;
  overflow: hidden;
  transform-origin: center center;
  will-change: transform;
}
</style>
