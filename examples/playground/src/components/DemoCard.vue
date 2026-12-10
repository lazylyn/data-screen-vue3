<script setup lang="ts">
import CodeBlock from './CodeBlock.vue'

withDefaults(
  defineProps<{
    title: string
    description?: string
    code?: string
    height?: string
  }>(),
  {
    description: '',
    code: '',
    height: '220px',
  },
)
</script>

<template>
  <article class="demo-card">
    <header class="demo-card__head">
      <div class="demo-card__meta">
        <h3>{{ title }}</h3>
        <p v-if="description">{{ description }}</p>
      </div>
      <div class="demo-card__actions">
        <slot name="actions" />
      </div>
    </header>

    <div class="demo-card__stage" :style="{ minHeight: height }">
      <slot />
    </div>

    <CodeBlock v-if="code" :code="code" />
  </article>
</template>

<style scoped>
.demo-card {
  min-width: 0;
  overflow: hidden;
  background: #ffffff;
  border: 1px solid #e6edf5;
  border-radius: 10px;
  box-shadow: 0 6px 20px rgba(15, 42, 74, 0.05);
}

.demo-card__head {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  justify-content: space-between;
  padding: 14px 16px;
}

.demo-card__meta h3 {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: #1f2d3d;
}

.demo-card__meta p {
  margin: 3px 0 0;
  font-size: 11.5px;
  line-height: 1.5;
  color: #7b8ca3;
}

.demo-card__actions {
  flex: none;
}

.demo-card__stage {
  display: flex;
  align-items: stretch;
  padding: 22px;
  background-color: #070d1a;
  background-image:
    linear-gradient(rgba(0, 194, 255, 0.055) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 194, 255, 0.055) 1px, transparent 1px);
  background-size: 26px 26px;
}

.demo-card__stage > :deep(*) {
  min-width: 0;
}
</style>
