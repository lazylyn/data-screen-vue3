<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { formatNumber } from '../../shared/format'
import { withAlpha } from '../../shared/color'
import type { ConicalColumnChartDataItem, ConicalColumnChartProps } from './types'

defineOptions({ name: 'DvConicalColumnChart' })

const props = withDefaults(defineProps<ConicalColumnChartProps>(), {
  data: () => [],
  colors: () => ['#00c2ff', '#00e4a1', '#ffc857', '#ff7a45', '#a78bfa'],
  unit: '',
  showValue: true,
  max: undefined,
  valueFormatter: undefined,
})

const ready = ref(false)

const maxValue = computed(() => {
  if (props.max !== undefined && props.max > 0) return props.max
  return Math.max(1, ...props.data.map((item) => Math.abs(item.value)))
})

const columns = computed(() =>
  props.data.map((item, index) => {
    const color = item.color ?? props.colors[index % props.colors.length] ?? '#00c2ff'
    const ratio = Math.min(Math.max(Math.abs(item.value) / maxValue.value, 0.03) * 0.8, 0.82)
    return {
      item,
      color,
      ratio,
      percent: `${ratio * 100}%`,
      background: `linear-gradient(90deg, ${withAlpha(color, 0.22)} 0%, ${color} 38%, ${withAlpha('#ffffff', 0.85)} 50%, ${color} 62%, ${withAlpha(color, 0.22)} 100%)`,
      glow: withAlpha(color, 0.45),
      text: props.valueFormatter
        ? props.valueFormatter(item)
        : `${formatNumber(item.value, 0)}${props.unit}`,
    }
  }),
)

onMounted(() => {
  requestAnimationFrame(() => {
    ready.value = true
  })
})
</script>

<template>
  <div class="dv-conical-column-chart">
    <div class="dv-conical-column-chart__columns">
      <div v-for="column in columns" :key="column.item.name" class="dv-conical-column-chart__col">
        <div class="dv-conical-column-chart__bar-wrap">
          <span
            v-if="showValue"
            class="dv-conical-column-chart__value"
            :style="{ bottom: `min(calc(${column.percent} + 8px), calc(100% - 18px))` }"
          >{{ column.text }}</span>
          <div
            class="dv-conical-column-chart__bar"
            :style="{
              transform: `scaleY(${ready ? column.ratio : 0})`,
              background: column.background,
              filter: `drop-shadow(0 0 8px ${column.glow})`,
            }"
          />
        </div>
        <span class="dv-conical-column-chart__name" :title="column.item.name">{{ column.item.name }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dv-conical-column-chart {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.dv-conical-column-chart__columns {
  display: flex;
  gap: 10px;
  align-items: flex-end;
  height: 100%;
  padding: 4px 2px 0;
}

.dv-conical-column-chart__col {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
  align-items: center;
  height: 100%;
  min-width: 0;
}

.dv-conical-column-chart__value {
  position: absolute;
  right: 0;
  left: 0;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: #7cf5ff;
  text-align: center;
  white-space: nowrap;
  transition: bottom 0.9s cubic-bezier(0.4, 0, 0.2, 1);
}

.dv-conical-column-chart__bar-wrap {
  position: relative;
  flex: 1;
  width: 100%;
  min-height: 0;
}

.dv-conical-column-chart__bar {
  position: absolute;
  top: 0;
  right: 19%;
  bottom: 0;
  left: 19%;
  min-height: 4px;
  clip-path: polygon(14% 0, 86% 0, 100% 100%, 0 100%);
  border-radius: 3px 3px 0 0;
  transform-origin: center bottom;
  transition: transform 0.9s cubic-bezier(0.4, 0, 0.2, 1);
}

.dv-conical-column-chart__name {
  width: 100%;
  overflow: hidden;
  font-size: 12px;
  color: rgba(216, 243, 255, 0.75);
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
