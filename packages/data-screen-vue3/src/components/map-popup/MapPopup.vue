<script setup lang="ts">
import { computed } from 'vue'
import DvBadge from '../badge/Badge.vue'
import type { MapPopupProps } from './types'

defineOptions({ name: 'DvMapPopup' })

const props = withDefaults(defineProps<MapPopupProps>(), {
  visible: true,
  title: '点位信息',
  status: '',
  statusType: 'normal',
  rows: () => [],
  x: 50,
  y: 50,
  width: 260,
  closable: true,
})

const emit = defineEmits<{
  (event: 'close'): void
}>()

const rootStyle = computed<Record<string, string>>(() => ({
  left: `${props.x}%`,
  top: `${props.y}%`,
  width: `${Math.max(180, props.width)}px`,
}))
</script>

<template>
  <div v-if="visible" class="dv-map-popup" :style="rootStyle" role="dialog" :aria-label="title">
    <div class="dv-map-popup__body">
      <header class="dv-map-popup__head">
        <span class="dv-map-popup__mark" aria-hidden="true" />
        <h4 class="dv-map-popup__title">{{ title }}</h4>
        <DvBadge v-if="status" :text="status" :type="statusType" size="sm" />
        <button v-if="closable" type="button" class="dv-map-popup__close" aria-label="关闭" @click="emit('close')">×</button>
      </header>

      <div class="dv-map-popup__content">
        <div v-for="row in rows" :key="row.label" class="dv-map-popup__row">
          <span>{{ row.label }}</span>
          <strong>{{ row.value }}</strong>
        </div>
        <slot />
      </div>
    </div>
    <span class="dv-map-popup__arrow" aria-hidden="true" />
  </div>
</template>

<style scoped>
.dv-map-popup {
  position: absolute;
  z-index: 20;
  box-sizing: border-box;
  color: #cfe8ff;
  transform: translate(-50%, -100%);
}

.dv-map-popup__body {
  position: relative;
  overflow: hidden;
  background:
    linear-gradient(180deg, rgba(0, 194, 255, 0.14), transparent 40%),
    rgba(4, 16, 32, 0.96);
  border: 1px solid rgba(0, 194, 255, 0.45);
  box-shadow:
    0 0 20px rgba(0, 194, 255, 0.25),
    inset 0 0 20px rgba(0, 0, 0, 0.35);
  clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
}

.dv-map-popup__head {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 10px 12px;
  border-bottom: 1px solid rgba(0, 194, 255, 0.18);
}

.dv-map-popup__mark {
  flex: none;
  width: 3px;
  height: 14px;
  background: #00c2ff;
  border-radius: 2px;
  box-shadow: 0 0 8px rgba(0, 194, 255, 0.6);
}

.dv-map-popup__title {
  flex: 1;
  margin: 0;
  overflow: hidden;
  font-size: 13px;
  font-weight: 600;
  color: #eafcff;
  letter-spacing: 0.06em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dv-map-popup__close {
  flex: none;
  width: 20px;
  height: 20px;
  padding: 0;
  font-size: 15px;
  line-height: 1;
  color: rgba(207, 232, 255, 0.6);
  cursor: pointer;
  background: transparent;
  border: none;
  border-radius: 3px;
}

.dv-map-popup__close:hover {
  color: #7cf5ff;
  background: rgba(0, 194, 255, 0.12);
}

.dv-map-popup__content {
  padding: 10px 12px;
}

.dv-map-popup__row {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  padding: 4px 0;
  font-size: 11px;
  border-bottom: 1px dashed rgba(0, 194, 255, 0.1);
}

.dv-map-popup__row:last-child {
  border-bottom: none;
}

.dv-map-popup__row span {
  color: rgba(216, 243, 255, 0.55);
}

.dv-map-popup__row strong {
  font-weight: 500;
  color: #7cf5ff;
  font-variant-numeric: tabular-nums;
}

.dv-map-popup__arrow {
  position: absolute;
  bottom: -6px;
  left: 50%;
  width: 12px;
  height: 12px;
  background: rgba(4, 16, 32, 0.96);
  border-right: 1px solid rgba(0, 194, 255, 0.45);
  border-bottom: 1px solid rgba(0, 194, 255, 0.45);
  transform: translateX(-50%) rotate(45deg);
}
</style>
