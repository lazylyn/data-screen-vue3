<script setup lang="ts">
import { computed } from 'vue'
import { clamp } from '../../shared/format'
import { withAlpha } from '../../shared/color'
import { useId } from '../../shared/use-id'
import type { WaterLevelPondProps } from './types'

defineOptions({ name: 'DvWaterLevelPond' })

const props = withDefaults(defineProps<WaterLevelPondProps>(), {
  value: 0,
  shape: 'circle',
  colors: () => ['#00c2ff', '#22e3ff', '#0084ff'],
  waveCount: 3,
  waveHeight: 8,
  waveOpacity: 0.75,
  backgroundColor: 'rgba(0, 194, 255, 0.08)',
  borderColor: 'rgba(0, 194, 255, 0.32)',
  borderWidth: 0,
  showText: true,
  textColor: '#ffffff',
  fontSize: 26,
  formatter: undefined,
})

const uid = useId('dv-pond')
const clipId = `${uid}-clip`
const gradientId = `${uid}-gradient`

const percent = computed(() => clamp(Number(props.value) || 0, 0, 100))
const waterY = computed(() => 200 - (percent.value / 100) * 200)

const shapeProps = computed(() => {
  if (props.shape === 'circle') {
    return { tag: 'circle', attrs: { cx: 100, cy: 100, r: 97 } }
  }
  if (props.shape === 'roundRect') {
    return { tag: 'rect', attrs: { x: 3, y: 3, width: 194, height: 194, rx: 18 } }
  }
  return { tag: 'rect', attrs: { x: 3, y: 3, width: 194, height: 194, rx: 0 } }
})

/** 水体裁剪贴住描边外沿，既不露缝也不溢色 */
const clipShape = computed(() => {
  if (props.shape === 'circle') {
    return { tag: 'circle', attrs: { cx: 100, cy: 100, r: 98 } }
  }
  if (props.shape === 'roundRect') {
    return { tag: 'rect', attrs: { x: 2, y: 2, width: 196, height: 196, rx: 19 } }
  }
  return { tag: 'rect', attrs: { x: 2, y: 2, width: 196, height: 196, rx: 0 } }
})

const preserveAspectRatio = computed(() => (props.shape === 'circle' ? 'xMidYMid meet' : 'none'))

const waves = computed(() => {
  const height = Math.max(0, props.waveHeight)
  const start = -400
  const end = 600
  let d = `M${start} 0 Q${start + 25} ${-height} ${start + 50} 0`
  for (let x = start + 100; x <= end; x += 50) {
    d += ` T${x} 0`
  }
  const path = `${d} L${end} 240 L${start} 240 Z`
  const count = Math.max(1, props.waveCount)
  return Array.from({ length: count }, (_, index) => {
    const color = props.colors[index % props.colors.length] ?? '#00c2ff'
    return {
      path,
      color: withAlpha(color, Math.max(0.1, props.waveOpacity - index * 0.12)),
      duration: `${3.2 + index * 0.7}s`,
      delay: `-${index * 0.9}s`,
      opacity: Math.max(0.15, 1 - index * 0.18),
    }
  })
})

const surfacePath = computed(() => {
  const height = Math.max(0, props.waveHeight)
  const start = -400
  const end = 600
  let d = `M${start} 0 Q${start + 25} ${-height} ${start + 50} 0`
  for (let x = start + 100; x <= end; x += 50) {
    d += ` T${x} 0`
  }
  return d
})

const text = computed(() =>
  props.formatter ? props.formatter(percent.value) : `${Math.round(percent.value)}%`,
)

const ariaLabel = computed(() => `水位 ${Math.round(percent.value)}%`)
</script>

<template>
  <div class="dv-water-level-pond">
    <svg
      viewBox="0 0 200 200"
      fill="none"
      :preserveAspectRatio="preserveAspectRatio"
      role="img"
      :aria-label="ariaLabel"
    >
      <defs>
        <clipPath :id="clipId">
          <component :is="clipShape.tag" v-bind="clipShape.attrs" />
        </clipPath>
        <linearGradient :id="gradientId" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" :stop-color="withAlpha(colors[0] ?? '#00c2ff', 0.92)" />
          <stop offset="55%" :stop-color="withAlpha(colors[1] ?? colors[0] ?? '#00c2ff', 0.55)" />
          <stop offset="100%" :stop-color="withAlpha(colors[2] ?? colors[0] ?? '#00c2ff', 0.3)" />
        </linearGradient>
      </defs>

      <g :clip-path="`url(#${clipId})`">
        <rect x="0" y="0" width="200" height="200" :fill="backgroundColor" />
        <g
          class="dv-water-level-pond__water"
          :style="{ transform: `translateY(${waterY}px)` }"
        >
          <rect x="-200" y="0" width="600" height="240" :fill="`url(#${gradientId})`" />
          <path
            :d="surfacePath"
            fill="none"
            :stroke="withAlpha(colors[1] ?? colors[0] ?? '#00c2ff', 0.9)"
            stroke-width="1.6"
            class="dv-water-level-pond__surface"
            :style="{ animationDuration: `${3.2}s` }"
          />
          <path
            v-for="(wave, index) in waves"
            :key="index"
            :d="wave.path"
            :fill="wave.color"
            :opacity="wave.opacity"
            class="dv-water-level-pond__wave"
            :style="{ animationDuration: wave.duration, animationDelay: wave.delay }"
          />
        </g>
      </g>

      <component
        :is="shapeProps.tag"
        v-bind="shapeProps.attrs"
        :stroke="borderColor"
        :stroke-width="borderWidth"
      />

      <text
        v-if="showText"
        x="100"
        y="108"
        text-anchor="middle"
        :fill="textColor"
        :font-size="fontSize"
        font-weight="600"
        class="dv-water-level-pond__text"
      >
        {{ text }}
      </text>
    </svg>
  </div>
</template>

<style scoped>
.dv-water-level-pond {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 40px;
  overflow: hidden;
}

.dv-water-level-pond svg {
  display: block;
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 0 10px rgba(0, 194, 255, 0.28));
}

.dv-water-level-pond__water {
  transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1);
}

.dv-water-level-pond__wave,
.dv-water-level-pond__surface {
  animation-name: dv-water-level-pond-wave;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  will-change: transform;
}

.dv-water-level-pond__wave {
  animation-direction: alternate;
}

.dv-water-level-pond__surface {
  filter: drop-shadow(0 0 3px rgba(120, 235, 255, 0.8));
}

.dv-water-level-pond__text {
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-variant-numeric: tabular-nums;
  text-shadow: 0 1px 4px rgba(0, 21, 41, 0.75);
  pointer-events: none;
}

@keyframes dv-water-level-pond-wave {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-100px);
  }
}
</style>
