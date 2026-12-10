<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { WeatherCardProps } from './types'

defineOptions({ name: 'DvWeatherCard' })

const props = withDefaults(defineProps<WeatherCardProps>(), {
  items: () => [],
  columns: 4,
  color: '#00c2ff',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-weather-color': props.color,
  '--dv-weather-soft': withAlpha(props.color, 0.14),
  '--dv-weather-line': withAlpha(props.color, 0.35),
  gridTemplateColumns: `repeat(${Math.max(1, props.columns)}, minmax(0, 1fr))`,
}))

const defaultIcons: Record<string, string> = {
  温度: '🌡',
  湿度: '💧',
  'PM2.5': '🌫',
  CO2: '🍃',
}
</script>

<template>
  <div class="dv-weather-card" :style="rootStyle">
    <div v-for="item in items" :key="item.label" class="dv-weather-card__item">
      <span class="dv-weather-card__icon">{{ item.icon ?? defaultIcons[item.label] ?? '◈' }}</span>
      <strong class="dv-weather-card__value">
        {{ item.value }}<em v-if="item.unit">{{ item.unit }}</em>
      </strong>
      <span class="dv-weather-card__label">{{ item.label }}</span>
    </div>
  </div>
</template>

<style scoped>
.dv-weather-card {
  display: grid;
  gap: 8px;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.dv-weather-card__item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 10px 6px;
  color: #d8f3ff;
  background:
    linear-gradient(180deg, var(--dv-weather-soft), transparent 68%),
    rgba(4, 14, 28, 0.8);
  border: 1px solid var(--dv-weather-line);
  border-radius: 5px;
}

.dv-weather-card__icon {
  font-size: 18px;
  line-height: 1;
}

.dv-weather-card__value {
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 20px;
  font-weight: 700;
  color: #ffffff;
  font-variant-numeric: tabular-nums;
  text-shadow: 0 0 12px var(--dv-weather-soft);
}

.dv-weather-card__value em {
  margin-left: 2px;
  font-size: 9px;
  font-style: normal;
  color: rgba(216, 243, 255, 0.5);
}

.dv-weather-card__label {
  font-size: 10px;
  color: rgba(216, 243, 255, 0.55);
  white-space: nowrap;
}
</style>
