<script setup lang="ts">
import { computed } from 'vue'
import { formatNumber } from '../../shared/format'
import { withAlpha } from '../../shared/color'
import type { RankingListItem, RankingListProps } from './types'

defineOptions({ name: 'DvRankingList' })

const props = withDefaults(defineProps<RankingListProps>(), {
  data: () => [],
  variant: 'default',
  unit: '',
  max: undefined,
  showBar: true,
  valueFormatter: undefined,
})

const maxValue = computed(() => {
  if (props.max !== undefined && props.max > 0) return props.max
  return Math.max(1, ...props.data.map((item) => Math.abs(item.value)))
})

const rows = computed(() =>
  props.data.map((item, index) => {
    const color = item.color ?? (index < 3 ? undefined : '#00c2ff')
    return {
      item,
      index,
      color,
      width: `${Math.max((Math.abs(item.value) / maxValue.value) * 100, 2)}%`,
      text: props.valueFormatter
        ? props.valueFormatter(item, index)
        : `${formatNumber(item.value, 0)}${props.unit}`,
    }
  }),
)

function rankClass(index: number): string {
  return index < 3 ? `is-top-${index + 1}` : ''
}

function barBackground(index: number, item: RankingListItem): string {
  if (item.color) return item.color
  if (index === 0) return 'linear-gradient(90deg, #ffb347, #ffe7a3)'
  if (index === 1) return 'linear-gradient(90deg, #7cf5ff, #c8f6ff)'
  if (index === 2) return 'linear-gradient(90deg, #ff7a45, #ffc9a3)'
  return 'linear-gradient(90deg, #0077ff, #00e4ff)'
}

function barShadow(item: RankingListItem, index: number): string {
  return `0 0 10px ${withAlpha(item.color ?? (index === 0 ? '#ffb347' : '#00c2ff'), 0.45)}`
}
</script>

<template>
  <div class="dv-ranking-list" :class="[`is-${variant}`, { 'no-bar': !showBar }]">
    <div v-for="row in rows" :key="`${row.item.name}-${row.index}`" class="dv-ranking-list__row">
      <span class="dv-ranking-list__rank" :class="rankClass(row.index)">{{ String(row.index + 1).padStart(2, '0') }}</span>

      <span class="dv-ranking-list__name" :title="row.item.name">{{ row.item.name }}</span>

      <span v-if="showBar" class="dv-ranking-list__track">
        <span
          class="dv-ranking-list__bar"
          :style="{ width: row.width, background: barBackground(row.index, row.item), boxShadow: barShadow(row.item, row.index) }"
        />
      </span>

      <span class="dv-ranking-list__value">{{ row.text }}</span>
    </div>
  </div>
</template>

<style scoped>
.dv-ranking-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  overflow: hidden;
  color: #cfe8ff;
}

.dv-ranking-list__row {
  display: grid;
  grid-template-columns: 30px minmax(64px, 0.9fr) minmax(80px, 1.6fr) auto;
  gap: 10px;
  align-items: center;
  min-height: 0;
}

.dv-ranking-list.no-bar .dv-ranking-list__row {
  grid-template-columns: 30px minmax(64px, 1fr) auto;
}

.dv-ranking-list__rank {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 12px;
  color: rgba(216, 243, 255, 0.55);
  font-variant-numeric: tabular-nums;
  border: 1px solid rgba(0, 194, 255, 0.2);
  border-radius: 4px;
}

.dv-ranking-list__rank.is-top-1 {
  color: #ffe7a3;
  border-color: rgba(255, 210, 92, 0.65);
  background: rgba(255, 179, 71, 0.12);
  box-shadow: 0 0 8px rgba(255, 179, 71, 0.3);
}

.dv-ranking-list__rank.is-top-2 {
  color: #d7f0ff;
  border-color: rgba(160, 220, 255, 0.6);
  background: rgba(124, 245, 255, 0.08);
}

.dv-ranking-list__rank.is-top-3 {
  color: #ffc9a3;
  border-color: rgba(255, 160, 100, 0.55);
  background: rgba(255, 122, 69, 0.08);
}

.dv-ranking-list__name {
  overflow: hidden;
  font-size: 12px;
  color: #d8f3ff;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-ranking-list__track {
  display: block;
  height: 8px;
  overflow: hidden;
  background: rgba(0, 194, 255, 0.1);
  border-radius: 999px;
}

.dv-ranking-list__bar {
  display: block;
  height: 100%;
  border-radius: inherit;
  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.dv-ranking-list__value {
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 12px;
  color: #7cf5ff;
  font-variant-numeric: tabular-nums;
  text-align: right;
  white-space: nowrap;
}

/* 大序号风格 */
.dv-ranking-list.is-number .dv-ranking-list__rank {
  width: 34px;
  height: 30px;
  font-size: 18px;
  font-weight: 700;
  color: rgba(124, 245, 255, 0.8);
  border: none;
  background: transparent;
}

.dv-ranking-list.is-number .dv-ranking-list__rank.is-top-1 {
  color: #ffb347;
}

/* 徽章风格 */
.dv-ranking-list.is-badge .dv-ranking-list__rank {
  width: auto;
  min-width: 42px;
  padding: 0 6px;
  font-size: 11px;
  color: #04121f;
  background: linear-gradient(135deg, #7cf5ff, #00c2ff);
  border: none;
  border-radius: 3px;
}

.dv-ranking-list.is-badge .dv-ranking-list__rank.is-top-1 {
  background: linear-gradient(135deg, #ffe7a3, #ffb347);
}

.dv-ranking-list.is-badge .dv-ranking-list__rank.is-top-2 {
  background: linear-gradient(135deg, #eafcff, #9bd8ff);
}

.dv-ranking-list.is-badge .dv-ranking-list__rank.is-top-3 {
  background: linear-gradient(135deg, #ffd0b0, #ff9d6b);
}

/* 进度条风格 */
.dv-ranking-list.is-progress .dv-ranking-list__track {
  height: 12px;
  border: 1px solid rgba(0, 194, 255, 0.2);
}

.dv-ranking-list.is-progress .dv-ranking-list__bar {
  background-image: repeating-linear-gradient(
    -45deg,
    rgba(255, 255, 255, 0.18) 0 6px,
    transparent 6px 12px
  );
  background-blend-mode: overlay;
}
</style>
