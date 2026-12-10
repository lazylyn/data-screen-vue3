<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { TitleTabsProps } from './types'

defineOptions({ name: 'DvTitleTabs' })

const props = withDefaults(defineProps<TitleTabsProps>(), {
  title: '数据看板',
  subtitle: '',
  items: () => [],
  modelValue: '',
  color: '#00c2ff',
})

const emit = defineEmits<{
  (event: 'update:modelValue', value: string | number): void
  (event: 'change', value: string | number): void
}>()

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-tabs-color': props.color,
  '--dv-tabs-soft': withAlpha(props.color, 0.14),
  '--dv-tabs-line': withAlpha(props.color, 0.4),
  '--dv-tabs-glow': withAlpha(props.color, 0.35),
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
  <div class="dv-title-tabs" :style="rootStyle">
    <div class="dv-title-tabs__head">
      <span class="dv-title-tabs__mark" aria-hidden="true" />
      <strong>{{ title }}</strong>
      <em v-if="subtitle">{{ subtitle }}</em>
      <span class="dv-title-tabs__line" aria-hidden="true" />
    </div>

    <div class="dv-title-tabs__list" role="tablist">
      <button
        v-for="item in items"
        :key="item.value"
        type="button"
        role="tab"
        class="dv-title-tabs__tab"
        :class="{ 'is-active': isActive(item.value) }"
        :aria-selected="isActive(item.value)"
        @click="select(item.value)"
      >
        {{ item.label }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.dv-title-tabs {
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  width: 100%;
  min-height: 32px;
  color: #eafcff;
}

.dv-title-tabs__head {
  display: flex;
  flex: 1;
  gap: 8px;
  align-items: baseline;
  min-width: 0;
}

.dv-title-tabs__mark {
  flex: none;
  width: 3px;
  height: 14px;
  background: var(--dv-tabs-color);
  border-radius: 2px;
  box-shadow: 0 0 8px var(--dv-tabs-glow);
}

.dv-title-tabs__head strong {
  flex: none;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.dv-title-tabs__head em {
  overflow: hidden;
  font-size: 9px;
  font-style: normal;
  color: rgba(124, 245, 255, 0.4);
  letter-spacing: 0.14em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-title-tabs__line {
  flex: 1;
  height: 1px;
  margin-left: 6px;
  background: linear-gradient(90deg, var(--dv-tabs-line), transparent);
  opacity: 0.6;
}

.dv-title-tabs__list {
  display: flex;
  flex: none;
  gap: 4px;
  padding: 3px;
  background: rgba(4, 14, 28, 0.7);
  border: 1px solid var(--dv-tabs-line);
  border-radius: 4px;
}

.dv-title-tabs__tab {
  padding: 4px 12px;
  font-family: inherit;
  font-size: 11px;
  color: rgba(216, 243, 255, 0.55);
  cursor: pointer;
  background: transparent;
  border: none;
  border-radius: 3px;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.dv-title-tabs__tab:hover {
  color: #eafcff;
}

.dv-title-tabs__tab.is-active {
  color: #04121f;
  background: var(--dv-tabs-color);
  box-shadow: 0 0 10px -4px var(--dv-tabs-glow);
}
</style>
