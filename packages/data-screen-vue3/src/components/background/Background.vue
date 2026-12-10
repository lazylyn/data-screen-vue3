<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { withAlpha } from '../../shared/color'
import { useId } from '../../shared/use-id'
import type { BackgroundProps } from './types'

defineOptions({ name: 'DvBackground' })

const props = withDefaults(defineProps<BackgroundProps>(), {
  rain: true,
  lines: true,
  grid: true,
  color: '#00c2ff',
  backgroundColor: '#050b18',
  density: 36,
  speed: 1,
})

const rootRef = ref<HTMLDivElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)

const uid = useId('dv-background')
const gradientId = `${uid}-line`

interface Raindrop {
  x: number
  y: number
  length: number
  speed: number
  alpha: number
}

let ctx: CanvasRenderingContext2D | null = null
let drops: Raindrop[] = []
let frameId = 0
let observer: ResizeObserver | null = null
let width = 0
let height = 0

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-bg-color': props.color,
  '--dv-bg-glow': withAlpha(props.color, 0.16),
  backgroundColor: props.backgroundColor,
}))

const paths = [
  'M0 430 Q220 170 460 300 T1000 180',
  'M0 160 Q260 370 520 220 T1000 380',
  'M120 600 Q330 350 560 480 T1000 420',
  'M0 300 Q300 70 620 250 T1000 300',
  'M0 520 Q360 440 640 540 T1000 500',
]

function createDrops(): void {
  const count = Math.max(6, Math.trunc(props.density))
  drops = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    length: 18 + Math.random() * 48,
    speed: (0.7 + Math.random() * 1.6) * props.speed,
    alpha: 0.12 + Math.random() * 0.4,
  }))
}

function setupCanvas(): void {
  const canvas = canvasRef.value
  const root = rootRef.value
  if (!canvas || !root) return
  ctx = canvas.getContext('2d')
  if (!ctx) return

  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  width = root.clientWidth
  height = root.clientHeight
  if (!width || !height) return

  canvas.width = Math.round(width * ratio)
  canvas.height = Math.round(height * ratio)
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
  createDrops()
}

function draw(): void {
  if (!ctx) return
  ctx.clearRect(0, 0, width, height)
  for (const drop of drops) {
    const gradient = ctx.createLinearGradient(drop.x, drop.y, drop.x, drop.y + drop.length)
    gradient.addColorStop(0, withAlpha(props.color, drop.alpha))
    gradient.addColorStop(1, withAlpha(props.color, 0))
    ctx.strokeStyle = gradient
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(drop.x, drop.y)
    ctx.lineTo(drop.x, drop.y + drop.length)
    ctx.stroke()

    drop.y += drop.speed
    if (drop.y > height) {
      drop.y = -drop.length
      drop.x = Math.random() * width
    }
  }
  frameId = requestAnimationFrame(draw)
}

onMounted(() => {
  if (!props.rain) return
  setupCanvas()
  if (!ctx) return
  frameId = requestAnimationFrame(draw)
  if (typeof ResizeObserver !== 'undefined' && rootRef.value) {
    observer = new ResizeObserver(() => setupCanvas())
    observer.observe(rootRef.value)
  }
  window.addEventListener('resize', setupCanvas)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frameId)
  observer?.disconnect()
  observer = null
  window.removeEventListener('resize', setupCanvas)
  ctx = null
  drops = []
})
</script>

<template>
  <div ref="rootRef" class="dv-background" :style="rootStyle">
    <canvas v-if="rain" ref="canvasRef" class="dv-background__rain" aria-hidden="true" />

    <svg v-if="lines" class="dv-background__lines" viewBox="0 0 1000 600" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <defs>
        <linearGradient :id="gradientId" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" :stop-color="color" stop-opacity="0" />
          <stop offset="45%" :stop-color="color" stop-opacity="0.65" />
          <stop offset="100%" :stop-color="color" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path
        v-for="(path, index) in paths"
        :key="index"
        :d="path"
        :stroke="`url(#${gradientId})`"
        stroke-width="1.2"
        stroke-dasharray="5 7"
        class="dv-background__path"
        :style="{ animationDelay: `-${index * 1.4}s` }"
      />
    </svg>

    <div v-if="grid" class="dv-background__grid" aria-hidden="true" />
    <div class="dv-background__glow" aria-hidden="true" />

    <div class="dv-background__content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-background {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 120px;
  overflow: hidden;
}

.dv-background__rain,
.dv-background__lines,
.dv-background__grid,
.dv-background__glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.dv-background__rain {
  opacity: 0.75;
}

.dv-background__lines {
  width: 100%;
  height: 100%;
  opacity: 0.55;
}

.dv-background__path {
  animation: dv-background-dash 6s linear infinite;
}

.dv-background__grid {
  background-image:
    linear-gradient(rgba(0, 194, 255, 0.055) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 194, 255, 0.055) 1px, transparent 1px);
  background-size: 46px 46px;
  mask-image: radial-gradient(ellipse at 50% 45%, #000 25%, transparent 78%);
}

.dv-background__glow {
  background: radial-gradient(circle at 50% 45%, var(--dv-bg-glow), transparent 58%);
}

.dv-background__content {
  position: relative;
  z-index: 2;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
}

@keyframes dv-background-dash {
  to {
    stroke-dashoffset: -140;
  }
}
</style>
