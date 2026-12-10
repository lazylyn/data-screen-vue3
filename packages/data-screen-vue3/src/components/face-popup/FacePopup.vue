<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { FacePopupProps } from './types'

defineOptions({ name: 'DvFacePopup' })

const props = withDefaults(defineProps<FacePopupProps>(), {
  title: '人脸识别中...',
  status: '请正对屏幕',
  tip: '识别成功后自动开门',
  color: '#31e6a8',
  closable: true,
})

const emit = defineEmits<{ (event: 'close'): void }>()

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-face-color': props.color,
  '--dv-face-soft': withAlpha(props.color, 0.14),
  '--dv-face-line': withAlpha(props.color, 0.45),
  '--dv-face-glow': withAlpha(props.color, 0.4),
}))
</script>

<template>
  <div class="dv-face-popup" :style="rootStyle">
    <button v-if="closable" type="button" class="dv-face-popup__close" aria-label="关闭" @click="emit('close')">×</button>

    <div class="dv-face-popup__frame">
      <span v-for="corner in ['tl', 'tr', 'bl', 'br']" :key="corner" class="dv-face-popup__corner" :class="`is-${corner}`" aria-hidden="true" />
      <span class="dv-face-popup__scan" aria-hidden="true" />

      <svg class="dv-face-popup__portrait" viewBox="0 0 100 120" fill="none" aria-hidden="true">
        <circle cx="50" cy="38" r="20" stroke="currentColor" stroke-width="2" />
        <path d="M18 112c0-18 14-30 32-30s32 12 32 30" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      </svg>

      <strong>{{ title }}</strong>
      <span class="dv-face-popup__status">{{ status }}</span>
    </div>

    <p>{{ tip }}</p>
  </div>
</template>

<style scoped>
.dv-face-popup {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 210px;
  padding: 14px 14px 12px;
  overflow: hidden;
  text-align: center;
  background:
    radial-gradient(circle at 50% 20%, var(--dv-face-soft), transparent 60%),
    rgba(4, 14, 28, 0.96);
  border: 1px solid var(--dv-face-line);
  box-shadow:
    0 0 22px -6px var(--dv-face-glow),
    inset 0 0 18px rgba(0, 0, 0, 0.3);
}

.dv-face-popup__close {
  position: absolute;
  top: 6px;
  right: 8px;
  width: 18px;
  height: 18px;
  padding: 0;
  font-size: 14px;
  color: rgba(216, 243, 255, 0.45);
  cursor: pointer;
  background: transparent;
  border: none;
}

.dv-face-popup__frame {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  padding: 12px 8px;
  overflow: hidden;
  background: linear-gradient(180deg, var(--dv-face-soft), rgba(0, 0, 0, 0.35));
  border: 1px solid var(--dv-face-line);
}

.dv-face-popup__portrait {
  width: 82px;
  height: 98px;
  color: var(--dv-face-color);
  filter: drop-shadow(0 0 8px var(--dv-face-glow));
  opacity: 0.9;
}

.dv-face-popup__frame strong {
  font-size: 12px;
  font-weight: 600;
  color: var(--dv-face-color);
  letter-spacing: 0.04em;
}

.dv-face-popup__status {
  font-size: 10px;
  color: rgba(216, 243, 255, 0.55);
}

.dv-face-popup__corner {
  position: absolute;
  width: 12px;
  height: 12px;
  border-color: var(--dv-face-color);
  border-style: solid;
  pointer-events: none;
}

.dv-face-popup__corner.is-tl {
  top: -1px;
  left: -1px;
  border-width: 2px 0 0 2px;
}

.dv-face-popup__corner.is-tr {
  top: -1px;
  right: -1px;
  border-width: 2px 2px 0 0;
}

.dv-face-popup__corner.is-bl {
  bottom: -1px;
  left: -1px;
  border-width: 0 0 2px 2px;
}

.dv-face-popup__corner.is-br {
  right: -1px;
  bottom: -1px;
  border-width: 0 2px 2px 0;
}

.dv-face-popup__scan {
  position: absolute;
  right: 8px;
  left: 8px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--dv-face-color), transparent);
  box-shadow: 0 0 8px var(--dv-face-glow);
  animation: dv-face-scan 2.4s ease-in-out infinite;
}

.dv-face-popup > p {
  margin: 10px 0 0;
  font-size: 10px;
  color: rgba(216, 243, 255, 0.45);
}

@keyframes dv-face-scan {
  0% {
    top: 16px;
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  80% {
    opacity: 1;
  }
  100% {
    top: calc(100% - 24px);
    opacity: 0;
  }
}
</style>
