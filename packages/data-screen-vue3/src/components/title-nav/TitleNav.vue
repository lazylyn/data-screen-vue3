<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { TitleNavProps } from './types'

defineOptions({ name: 'DvTitleNav' })

const props = withDefaults(defineProps<TitleNavProps>(), {
  title: '智慧城市运行监测中心',
  subtitle: '',
  position: 'left',
  items: () => [],
  modelValue: '',
  extra: '',
  color: '#00c2ff',
})

const emit = defineEmits<{
  (event: 'update:modelValue', value: string | number): void
  (event: 'change', value: string | number): void
}>()

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-nav-color': props.color,
  '--dv-nav-soft': withAlpha(props.color, 0.14),
  '--dv-nav-line': withAlpha(props.color, 0.4),
  '--dv-nav-glow': withAlpha(props.color, 0.35),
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
  <div class="dv-title-nav" :class="`is-${position}`" :style="rootStyle">
    <div class="dv-title-nav__brand">
      <span class="dv-title-nav__mark" aria-hidden="true" />
      <h2>{{ title }}</h2>
      <em v-if="subtitle">{{ subtitle }}</em>
    </div>

    <nav v-if="items.length" class="dv-title-nav__nav">
      <button
        v-for="item in items"
        :key="item.value"
        type="button"
        class="dv-title-nav__item"
        :class="{ 'is-active': isActive(item.value) }"
        @click="select(item.value)"
      >
        {{ item.label }}
      </button>
    </nav>

    <div class="dv-title-nav__extra">
      <slot name="extra">{{ extra }}</slot>
    </div>
  </div>
</template>

<style scoped>
.dv-title-nav {
  position: relative;
  display: flex;
  gap: 20px;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  min-height: 52px;
  color: #eafcff;
}

.dv-title-nav__brand {
  display: flex;
  flex: none;
  gap: 8px;
  align-items: baseline;
  min-width: 0;
}

.dv-title-nav__mark {
  flex: none;
  width: 3px;
  height: 18px;
  background: var(--dv-nav-color);
  border-radius: 2px;
  box-shadow: 0 0 10px var(--dv-nav-glow);
}

.dv-title-nav__brand h2 {
  margin: 0;
  overflow: hidden;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-overflow: ellipsis;
  text-shadow: 0 0 14px var(--dv-nav-glow);
  white-space: nowrap;
}

.dv-title-nav__brand em {
  font-size: 9px;
  font-style: normal;
  color: rgba(124, 245, 255, 0.42);
  letter-spacing: 0.16em;
  white-space: nowrap;
}

.dv-title-nav__nav {
  display: flex;
  flex: 1;
  gap: 4px;
  align-items: center;
  min-width: 0;
  overflow: auto;
}

.dv-title-nav__item {
  flex: none;
  padding: 4px 12px;
  font-family: inherit;
  font-size: 12px;
  color: rgba(216, 243, 255, 0.55);
  white-space: nowrap;
  cursor: pointer;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 3px;
  transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}

.dv-title-nav__item:hover {
  color: #eafcff;
  border-color: var(--dv-nav-line);
}

.dv-title-nav__item.is-active {
  color: var(--dv-nav-color);
  background: var(--dv-nav-soft);
  border-color: var(--dv-nav-line);
  box-shadow: inset 0 0 12px var(--dv-nav-soft);
}

.dv-title-nav__extra {
  flex: none;
  margin-left: auto;
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 13px;
  color: rgba(216, 243, 255, 0.6);
  letter-spacing: 0.08em;
  white-space: nowrap;
}

/* 居中布局 */
.dv-title-nav.is-center {
  flex-direction: column;
  gap: 6px;
  padding: 8px 0;
}

.dv-title-nav.is-center .dv-title-nav__brand {
  flex-wrap: wrap;
  justify-content: center;
  row-gap: 2px;
}

.dv-title-nav.is-center .dv-title-nav__brand em {
  flex-basis: 100%;
  text-align: center;
}

.dv-title-nav.is-center .dv-title-nav__brand h2 {
  font-size: 26px;
  letter-spacing: 0.2em;
}

.dv-title-nav.is-center .dv-title-nav__nav {
  flex: none;
  justify-content: center;
}

.dv-title-nav.is-center .dv-title-nav__extra {
  position: absolute;
  top: 50%;
  right: 0;
  margin: 0;
  transform: translateY(-50%);
}

@media (max-width: 900px) {
  .dv-title-nav.is-center .dv-title-nav__extra {
    display: none;
  }

  .dv-title-nav__brand h2 {
    font-size: 16px;
  }

  .dv-title-nav.is-center .dv-title-nav__brand h2 {
    font-size: 18px;
  }
}
</style>
