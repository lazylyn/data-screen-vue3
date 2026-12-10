<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { easeOutCubic, formatNumber } from '../../shared/format'
import type { DigitalFlopProps } from './types'

defineOptions({ name: 'DvDigitalFlop' })

const props = withDefaults(defineProps<DigitalFlopProps>(), {
  value: 0,
  decimals: 0,
  duration: 1200,
  separator: ',',
  prefix: '',
  suffix: '',
  formatter: undefined,
  color: '#ffffff',
  fontSize: 28,
  fontWeight: 700,
  textAlign: 'center',
})

const emit = defineEmits<{
  (event: 'animation-end', value: number): void
}>()

const displayed = ref(0)
let frameId = 0

const requestFrame = (callback: FrameRequestCallback): number => {
  if (typeof requestAnimationFrame === 'function') return requestAnimationFrame(callback)
  return setTimeout(() => callback(Date.now()), 16) as unknown as number
}

const cancelFrame = (id: number): void => {
  if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(id)
  else clearTimeout(id)
}

function computeText(value: number): string {
  const safe = Number.isFinite(value) ? value : 0
  if (props.formatter) return props.formatter(safe)
  return `${props.prefix}${formatNumber(safe, props.decimals, props.separator)}${props.suffix}`
}

const text = computed(() => computeText(displayed.value))

const rootStyle = computed<Record<string, string>>(() => ({
  color: props.color,
  fontSize: typeof props.fontSize === 'number' ? `${props.fontSize}px` : props.fontSize,
  fontWeight: String(props.fontWeight),
  textAlign: props.textAlign,
}))

function animateTo(target: number): void {
  cancelFrame(frameId)
  const to = Number.isFinite(target) ? target : 0
  const reduceMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (props.duration <= 0 || reduceMotion) {
    displayed.value = to
    emit('animation-end', to)
    return
  }

  const from = displayed.value
  let startTime = 0

  const step = (time: number): void => {
    if (!startTime) startTime = time
    const progress = Math.min(1, (time - startTime) / props.duration)
    displayed.value = from + (to - from) * easeOutCubic(progress)
    if (progress < 1) {
      frameId = requestFrame(step)
      return
    }
    displayed.value = to
    emit('animation-end', to)
  }

  frameId = requestFrame(step)
}

watch(
  () => props.value,
  (value) => animateTo(value),
)

onMounted(() => {
  animateTo(props.value)
})

onBeforeUnmount(() => cancelFrame(frameId))
</script>

<template>
  <span class="dv-digital-flop" :style="rootStyle" :aria-label="computeText(value)">
    <span class="dv-digital-flop__text">{{ text }}</span>
  </span>
</template>

<style scoped>
.dv-digital-flop {
  display: inline-block;
  box-sizing: border-box;
  max-width: 100%;
  overflow: hidden;
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
  white-space: nowrap;
  text-shadow: 0 0 12px rgba(0, 194, 255, 0.35);
}

.dv-digital-flop__text {
  display: inline-block;
  letter-spacing: 0.02em;
}
</style>
