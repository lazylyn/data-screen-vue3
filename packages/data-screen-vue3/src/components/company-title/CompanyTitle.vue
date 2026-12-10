<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { CompanyTitleProps } from './types'

defineOptions({ name: 'DvCompanyTitle' })

const props = withDefaults(defineProps<CompanyTitleProps>(), {
  title: '数据可视化系统标题',
  subtitle: '',
  company: '有限公司',
  date: '2026-03-17',
  time: '12:37:05',
  variant: 'company',
  items: () => [],
  modelValue: '',
  color: '#00c2ff',
})

const emit = defineEmits<{
  (event: 'update:modelValue', value: string | number): void
  (event: 'change', value: string | number): void
}>()

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-company-color': props.color,
  '--dv-company-soft': withAlpha(props.color, 0.14),
  '--dv-company-line': withAlpha(props.color, 0.45),
  '--dv-company-glow': withAlpha(props.color, 0.35),
}))

function select(value: string | number): void {
  emit('update:modelValue', value)
  emit('change', value)
}

function isActive(value: string | number): boolean {
  return value === props.modelValue
}
</script>

<template>
  <div class="dv-company-title" :class="`is-${variant}`" :style="rootStyle">
    <div class="dv-company-title__left">
      <span v-if="company" class="dv-company-title__company">{{ company }}</span>
      <span v-if="date" class="dv-company-title__date">{{ date }}</span>
    </div>

    <span class="dv-company-title__mark" aria-hidden="true" />

    <div class="dv-company-title__center">
      <h1>{{ title }}</h1>
      <p v-if="subtitle">{{ subtitle }}</p>
    </div>

    <div class="dv-company-title__right">
      <nav v-if="variant === 'nav' && items.length" class="dv-company-title__nav">
        <button
          v-for="item in items"
          :key="item.value"
          type="button"
          class="dv-company-title__item"
          :class="{ 'is-active': isActive(item.value) }"
          @click="select(item.value)"
        >
          {{ item.label }}
        </button>
      </nav>
      <span v-if="time" class="dv-company-title__time">{{ time }}</span>
    </div>
  </div>
</template>

<style scoped>
.dv-company-title {
  display: flex;
  gap: 14px;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  min-height: 46px;
  padding: 0 14px;
  background:
    linear-gradient(90deg, var(--dv-company-soft), transparent 22%, transparent 78%, var(--dv-company-soft)),
    rgba(3, 12, 24, 0.7);
  border-top: 1px solid var(--dv-company-line);
  border-bottom: 1px solid var(--dv-company-line);
}

.dv-company-title__left {
  display: flex;
  flex: 1;
  gap: 10px;
  align-items: center;
  min-width: 0;
}

.dv-company-title__company {
  flex: none;
  font-size: 11px;
  color: rgba(216, 243, 255, 0.7);
  letter-spacing: 0.1em;
  white-space: nowrap;
}

.dv-company-title__date {
  flex: none;
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 10px;
  color: rgba(216, 243, 255, 0.4);
  white-space: nowrap;
}

.dv-company-title__mark {
  flex: none;
  width: 3px;
  height: 16px;
  background: var(--dv-company-color);
  border-radius: 2px;
  box-shadow: 0 0 8px var(--dv-company-glow);
}

.dv-company-title__center {
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 2px;
  align-items: center;
  padding: 0 24px;
}

.dv-company-title__center h1 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: #f2feff;
  letter-spacing: 0.16em;
  white-space: nowrap;
  text-shadow: 0 0 14px var(--dv-company-glow);
}

.dv-company-title__center p {
  margin: 0;
  font-size: 8px;
  color: rgba(124, 245, 255, 0.45);
  letter-spacing: 0.22em;
  white-space: nowrap;
}

.dv-company-title__right {
  display: flex;
  flex: 1;
  gap: 10px;
  align-items: center;
  justify-content: flex-end;
  min-width: 0;
}

.dv-company-title__time {
  flex: none;
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 13px;
  color: var(--dv-company-color);
  letter-spacing: 0.08em;
  white-space: nowrap;
}

.dv-company-title__nav {
  display: flex;
  gap: 4px;
  align-items: center;
  min-width: 0;
  overflow: auto;
}

.dv-company-title__item {
  flex: none;
  padding: 3px 10px;
  font-family: inherit;
  font-size: 11px;
  color: rgba(216, 243, 255, 0.55);
  white-space: nowrap;
  cursor: pointer;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 3px;
}

.dv-company-title__item.is-active {
  color: var(--dv-company-color);
  background: var(--dv-company-soft);
  border-color: var(--dv-company-line);
}

/* 左标题 + 右侧指标 */
.dv-company-title.is-split .dv-company-title__center {
  flex: 1;
  align-items: flex-start;
  padding: 0;
}

.dv-company-title.is-split .dv-company-title__center h1 {
  font-size: 18px;
}

.dv-company-title.is-split .dv-company-title__left {
  display: none;
}

.dv-company-title.is-split .dv-company-title__mark {
  height: 22px;
}

/* 导航布局 */
.dv-company-title.is-nav .dv-company-title__center {
  padding: 0 12px;
}

.dv-company-title.is-nav .dv-company-title__center h1 {
  font-size: 17px;
}

@media (max-width: 900px) {
  .dv-company-title__left {
    display: none;
  }

  .dv-company-title__center h1 {
    font-size: 16px;
    letter-spacing: 0.08em;
  }

  .dv-company-title__nav {
    display: none;
  }
}
</style>
