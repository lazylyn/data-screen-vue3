<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, watch } from 'vue'
import { withAlpha } from '../../shared/color'
import DvButton from '../button/Button.vue'
import type { DialogProps, DialogVariant } from './types'

defineOptions({ name: 'DvDialog' })

const props = withDefaults(defineProps<DialogProps>(), {
  modelValue: false,
  inline: false,
  title: '提示',
  variant: 'primary',
  width: 520,
  closable: true,
  maskClosable: true,
  showFooter: true,
  confirmText: '确 定',
  cancelText: '取 消',
  autoClose: true,
})

const emit = defineEmits<{
  (event: 'update:modelValue', value: boolean): void
  (event: 'confirm'): void
  (event: 'cancel'): void
  (event: 'close', reason: 'close' | 'mask' | 'esc' | 'cancel'): void
}>()

const palettes: Record<DialogVariant, string> = {
  primary: '#00c2ff',
  success: '#2fe6a8',
  warning: '#ffb347',
  danger: '#ff4d5e',
}

const color = computed(() => palettes[props.variant])

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-dialog-color': color.value,
  '--dv-dialog-soft': withAlpha(color.value, 0.14),
  '--dv-dialog-glow': withAlpha(color.value, 0.45),
  '--dv-dialog-line': withAlpha(color.value, 0.55),
}))

const panelStyle = computed<Record<string, string>>(() => ({
  width: typeof props.width === 'number' ? `${props.width}px` : props.width,
}))

const confirmVariant = computed(() => {
  if (props.variant === 'danger') return 'error' as const
  if (props.variant === 'success') return 'success' as const
  if (props.variant === 'warning') return 'secondary' as const
  return 'primary' as const
})

let lockCount = 0
let originalOverflow = ''

function lockScroll(): void {
  if (typeof document === 'undefined' || props.inline) return
  if (lockCount === 0) {
    originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
  lockCount += 1
}

function unlockScroll(): void {
  if (typeof document === 'undefined' || props.inline) return
  if (lockCount === 0) return
  lockCount -= 1
  if (lockCount === 0) document.body.style.overflow = originalOverflow
}

function close(reason: 'close' | 'mask' | 'esc' | 'cancel' = 'close'): void {
  emit('update:modelValue', false)
  emit('close', reason)
}

function onCancel(): void {
  emit('cancel')
  close('cancel')
}

function onConfirm(): void {
  emit('confirm')
  if (props.autoClose) close('close')
}

function onMask(): void {
  if (!props.maskClosable) return
  emit('cancel')
  close('mask')
}

function onKeydown(event: KeyboardEvent): void {
  if (props.inline) return
  if (event.key === 'Escape' && props.modelValue) close('esc')
}

watch(
  () => props.modelValue,
  (open) => {
    if (open) lockScroll()
    else unlockScroll()
  },
  { immediate: true },
)

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  if (props.modelValue) unlockScroll()
})
</script>

<template>
  <Teleport to="body" :disabled="inline">
    <Transition name="dv-dialog-fade">
      <div v-if="modelValue" class="dv-dialog" :class="{ 'is-inline': inline }" :style="rootStyle">
        <div v-if="!inline" class="dv-dialog__mask" @click="onMask" />

        <div class="dv-dialog__panel" :style="panelStyle" role="dialog" aria-modal="true" :aria-label="title">
          <span v-for="corner in ['tl', 'tr', 'bl', 'br']" :key="corner" class="dv-dialog__corner" :class="`is-${corner}`" aria-hidden="true" />

          <header class="dv-dialog__head">
            <span class="dv-dialog__mark" aria-hidden="true" />
            <slot name="header">
              <h3 class="dv-dialog__title">{{ title }}</h3>
            </slot>
            <button v-if="closable" type="button" class="dv-dialog__close" aria-label="关闭" @click="close('close')">×</button>
          </header>

          <div class="dv-dialog__body">
            <slot />
          </div>

          <footer v-if="showFooter" class="dv-dialog__footer">
            <slot name="footer">
              <DvButton variant="default" size="sm" @click="onCancel">{{ cancelText }}</DvButton>
              <DvButton :variant="confirmVariant" size="sm" @click="onConfirm">{{ confirmText }}</DvButton>
            </slot>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.dv-dialog {
  position: fixed;
  inset: 0;
  z-index: 3000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.dv-dialog.is-inline {
  position: relative;
  inset: auto;
  display: flex;
  justify-content: center;
  width: 100%;
  padding: 0;
}

.dv-dialog.is-inline .dv-dialog__panel {
  width: auto;
  max-width: 100%;
  max-height: none;
  margin: 0 auto;
}

.dv-dialog__mask {
  position: absolute;
  inset: 0;
  background: rgba(0, 8, 18, 0.68);
  backdrop-filter: blur(2px);
}

.dv-dialog__panel {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  max-width: 92vw;
  max-height: 86vh;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 50% 0, var(--dv-dialog-soft), transparent 58%),
    linear-gradient(180deg, var(--dv-dialog-soft), transparent 24%),
    #05101f;
  border: 1px solid var(--dv-dialog-line);
  border-radius: 0;
  box-shadow:
    0 0 36px var(--dv-dialog-glow),
    inset 0 0 30px rgba(0, 0, 0, 0.45);
}

.dv-dialog__corner {
  position: absolute;
  z-index: 2;
  width: 18px;
  height: 18px;
  border-style: solid;
  border-color: var(--dv-dialog-color);
  filter: drop-shadow(0 0 4px var(--dv-dialog-glow));
  pointer-events: none;
}

.dv-dialog__corner.is-tl {
  top: 0;
  left: 0;
  border-width: 2px 0 0 2px;
}

.dv-dialog__corner.is-tr {
  top: 0;
  right: 0;
  border-width: 2px 2px 0 0;
}

.dv-dialog__corner.is-bl {
  bottom: 0;
  left: 0;
  border-width: 0 0 2px 2px;
}

.dv-dialog__corner.is-br {
  right: 0;
  bottom: 0;
  border-width: 0 2px 2px 0;
}

.dv-dialog__head {
  position: relative;
  display: flex;
  flex: none;
  gap: 8px;
  align-items: center;
  height: 48px;
  padding: 0 18px;
  background: linear-gradient(180deg, var(--dv-dialog-soft), transparent);
  border-bottom: 1px solid var(--dv-dialog-line);
}

.dv-dialog__head::after {
  position: absolute;
  right: 14%;
  bottom: -1px;
  left: 14%;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--dv-dialog-color), transparent);
  content: '';
  opacity: 0.7;
  pointer-events: none;
}

.dv-dialog__mark {
  width: 3px;
  height: 16px;
  background: var(--dv-dialog-color);
  border-radius: 2px;
  box-shadow: 0 0 8px var(--dv-dialog-glow);
}

.dv-dialog__title {
  flex: 1;
  margin: 0;
  overflow: hidden;
  font-size: 15px;
  font-weight: 600;
  color: var(--dv-dialog-color);
  letter-spacing: 0.1em;
  text-overflow: ellipsis;
  text-shadow: 0 0 10px var(--dv-dialog-glow);
  white-space: nowrap;
}

.dv-dialog__close {
  flex: none;
  width: 26px;
  height: 26px;
  padding: 0;
  font-size: 18px;
  line-height: 1;
  color: var(--dv-dialog-color);
  cursor: pointer;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 4px;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.dv-dialog__close:hover {
  background: var(--dv-dialog-soft);
  border-color: var(--dv-dialog-line);
}

.dv-dialog__body {
  flex: 1;
  min-height: 80px;
  padding: 20px 20px 18px;
  overflow-y: auto;
  font-size: 13px;
  line-height: 1.8;
  color: #cfe8ff;
}

.dv-dialog__footer {
  display: flex;
  flex: none;
  gap: 10px;
  align-items: center;
  justify-content: flex-end;
  padding: 12px 18px;
  border-top: 1px solid rgba(0, 194, 255, 0.12);
}

.dv-dialog-fade-enter-active,
.dv-dialog-fade-leave-active {
  transition: opacity 0.24s ease;
}

.dv-dialog-fade-enter-active .dv-dialog__panel,
.dv-dialog-fade-leave-active .dv-dialog__panel {
  transition: transform 0.24s ease;
}

.dv-dialog-fade-enter-from,
.dv-dialog-fade-leave-to {
  opacity: 0;
}

.dv-dialog-fade-enter-from .dv-dialog__panel,
.dv-dialog-fade-leave-to .dv-dialog__panel {
  transform: translateY(12px) scale(0.98);
}
</style>
