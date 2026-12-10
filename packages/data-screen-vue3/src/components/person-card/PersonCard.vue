<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { PersonCardProps } from './types'

defineOptions({ name: 'DvPersonCard' })

const props = withDefaults(defineProps<PersonCardProps>(), {
  name: '李大海',
  subtitle: '物流运输 · 杭州分公司',
  avatar: '',
  fields: () => [],
  tags: () => [],
  color: '#00c2ff',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-person-color': props.color,
  '--dv-person-soft': withAlpha(props.color, 0.14),
  '--dv-person-line': withAlpha(props.color, 0.4),
  '--dv-person-glow': withAlpha(props.color, 0.35),
}))

const initial = computed(() => props.name.slice(0, 1))
</script>

<template>
  <div class="dv-person-card" :style="rootStyle">
    <div class="dv-person-card__avatar">
      <img v-if="avatar" :src="avatar" :alt="name" />
      <span v-else>{{ initial }}</span>
    </div>

    <div class="dv-person-card__main">
      <div class="dv-person-card__head">
        <strong>{{ name }}</strong>
        <span v-if="subtitle">{{ subtitle }}</span>
      </div>

      <ul v-if="fields.length" class="dv-person-card__fields">
        <li v-for="field in fields" :key="field.label">
          <span>{{ field.label }}</span>
          <strong>{{ field.value }}</strong>
        </li>
      </ul>

      <div v-if="tags.length" class="dv-person-card__tags">
        <span v-for="tag in tags" :key="tag">{{ tag }}</span>
      </div>

      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-person-card {
  display: flex;
  gap: 14px;
  box-sizing: border-box;
  padding: 14px;
  background:
    linear-gradient(135deg, var(--dv-person-soft), transparent 55%),
    rgba(5, 12, 24, 0.85);
  border: 1px solid var(--dv-person-line);
  border-radius: 6px;
  box-shadow: inset 0 0 22px var(--dv-person-soft);
}

.dv-person-card__avatar {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  overflow: hidden;
  font-size: 24px;
  font-weight: 700;
  color: var(--dv-person-color);
  background: var(--dv-person-soft);
  border: 1px solid var(--dv-person-line);
  border-radius: 6px;
  box-shadow: 0 0 14px -6px var(--dv-person-glow);
}

.dv-person-card__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.dv-person-card__main {
  flex: 1;
  min-width: 0;
}

.dv-person-card__head {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.dv-person-card__head strong {
  font-size: 15px;
  color: #eafcff;
  letter-spacing: 0.06em;
}

.dv-person-card__head span {
  overflow: hidden;
  font-size: 11px;
  color: rgba(216, 243, 255, 0.5);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-person-card__fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px 12px;
  padding: 0;
  margin: 10px 0 0;
  list-style: none;
}

.dv-person-card__fields li {
  display: flex;
  gap: 6px;
  min-width: 0;
  font-size: 11px;
}

.dv-person-card__fields span {
  flex: none;
  color: rgba(216, 243, 255, 0.4);
}

.dv-person-card__fields strong {
  overflow: hidden;
  font-weight: 500;
  color: rgba(216, 243, 255, 0.78);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-person-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}

.dv-person-card__tags span {
  padding: 1px 8px;
  font-size: 10px;
  color: var(--dv-person-color);
  background: var(--dv-person-soft);
  border: 1px solid var(--dv-person-line);
  border-radius: 999px;
}
</style>
