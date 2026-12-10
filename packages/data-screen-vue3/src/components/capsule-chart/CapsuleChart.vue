<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { formatNumber } from '../../shared/format'
import { withAlpha } from '../../shared/color'
import type { CapsuleChartDataItem, CapsuleChartProps } from './types'

defineOptions({ name: 'DvCapsuleChart' })

const props = withDefaults(defineProps<CapsuleChartProps>(), {
  data: () => [],
  unit: '',
  colors: () => ['#00c2ff', '#00e4a1', '#ffc857', '#ff7a45', '#a78bfa'],
  showValue: true,
  max: undefined,
  valueFormatter: undefined,
})

const ready = ref(false)

const maxValue = computed(() => {
  if (props.max !== undefined && props.max > 0) return props.max
  return Math.max(1, ...props.data.map((item) => Math.abs(item.value)))
})

const rows = computed(() =>
  props.data.map((item, index) => {
    const color = item.color ?? props.colors[index % props.colors.length] ?? '#00c2ff'
    return {
      item,
      color,
      gradient: `linear-gradient(90deg, ${withAlpha(color, 0.35)}, ${color})`,
      percent: `${Math.max((Math.abs(item.value) / maxValue.value) * 100, 2)}%`,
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
  <div class="dv-capsule-chart">
    <div v-for="row in rows" :key="row.item.name" class="dv-capsule-chart__row">
      <span class="dv-capsule-chart__name" :title="row.item.name">{{ row.item.name }}</span>
      <span class="dv-capsule-chart__track">
        <span
          class="dv-capsule-chart__fill"
          :style="{
            width: ready ? row.percent : '0%',
            background: row.gradient,
            boxShadow: `0 0 10px ${withAlpha(row.color, 0.55)}`,
          }"
        />
      </span>
      <span v-if="showValue" class="dv-capsule-chart__value">{{ row.text }}</span>
    </div>
  </div>
</template>

<style scoped>
.dv-capsule-chart {
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  overflow: hidden;
  color: #cfe8ff;
}

.dv-capsule-chart__row {
  display: grid;
  grid-template-columns: minmax(64px, 0.8fr) minmax(80px, 2.2fr) auto;
  gap: 10px;
  align-items: center;
  min-height: 0;
}

.dv-capsule-chart__name {
  overflow: hidden;
  font-size: 12px;
  color: #d8f3ff;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-capsule-chart__track {
  position: relative;
  display: block;
  height: 14px;
  overflow: hidden;
  background: rgba(0, 194, 255, 0.1);
  border-radius: 999px;
}

.dv-capsule-chart__fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  transition: width 0.9s cubic-bezier(0.4, 0, 0.2, 1);
}

.dv-capsule-chart__value {
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: #7cf5ff;
  text-align: right;
  white-space: nowrap;
}
</style>
