<script setup lang="ts">
import { computed } from 'vue'
import { formatNumber } from '../../shared/format'
import { withAlpha } from '../../shared/color'
import type { PodiumItem, RankingPodiumProps } from './types'

defineOptions({ name: 'DvRankingPodium' })

const props = withDefaults(defineProps<RankingPodiumProps>(), {
  data: () => [
    { name: '滨江商务区', value: 9860 },
    { name: '中央公园', value: 8420 },
    { name: '高铁新城', value: 7360 },
  ],
  unit: '',
  sort: true,
  colors: () => ['#ffc857', '#9fe8ff', '#ff9d6b'],
  valueFormatter: undefined,
})

const ranks = computed(() => {
  const list = [...props.data]
  if (props.sort) list.sort((a, b) => b.value - a.value)
  const first = list[0]
  const second = list[1]
  const third = list[2]

  return [
    { rank: 2, item: second, color: props.colors[1] ?? '#9fe8ff', height: '64%' },
    { rank: 1, item: first, color: props.colors[0] ?? '#ffc857', height: '100%' },
    { rank: 3, item: third, color: props.colors[2] ?? '#ff9d6b', height: '48%' },
  ].filter((entry): entry is { rank: number; item: PodiumItem; color: string; height: string } => Boolean(entry.item))
})

function textOf(item: PodiumItem): string {
  return props.valueFormatter
    ? props.valueFormatter(item)
    : `${formatNumber(item.value, 0)}${props.unit}`
}
</script>

<template>
  <div class="dv-podium">
    <div v-for="entry in ranks" :key="entry.rank" class="dv-podium__col" :class="`is-${entry.rank}`">
      <span class="dv-podium__name">{{ entry.item.name }}</span>
      <strong class="dv-podium__value">{{ textOf(entry.item) }}</strong>

      <div
        class="dv-podium__block"
        :style="{
          height: entry.height,
          background: `linear-gradient(180deg, ${withAlpha(entry.color, 0.45)}, ${withAlpha(entry.color, 0.06)})`,
          borderColor: withAlpha(entry.color, 0.55),
          boxShadow: `0 0 18px ${withAlpha(entry.color, 0.25)}`,
        }"
      >
        <span class="dv-podium__rank" :style="{ color: entry.color }">{{ entry.rank }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dv-podium {
  display: flex;
  gap: 10px;
  align-items: flex-end;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 180px;
  padding: 12px 8px 0;
}

.dv-podium__col {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  justify-content: flex-end;
  height: 100%;
  max-width: 150px;
  min-width: 0;
}

.dv-podium__name {
  overflow: hidden;
  max-width: 100%;
  font-size: 12px;
  color: #e2f6ff;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-podium__value {
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 15px;
  font-variant-numeric: tabular-nums;
  color: #7cf5ff;
}

.dv-podium__block {
  position: relative;
  width: 100%;
  overflow: hidden;
  border: 1px solid;
  border-bottom: none;
  border-radius: 6px 6px 0 0;
  transition: height 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.dv-podium__block::after {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 2px;
  background: currentColor;
  content: '';
  opacity: 0.8;
}

.dv-podium__col.is-1 .dv-podium__name {
  font-size: 13px;
  font-weight: 600;
}

.dv-podium__rank {
  position: absolute;
  top: 8px;
  left: 50%;
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 22px;
  font-weight: 700;
  line-height: 1;
  transform: translateX(-50%);
}
</style>
