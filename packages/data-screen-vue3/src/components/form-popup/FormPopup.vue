<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { withAlpha } from '../../shared/color'
import type { FormPopupProps } from './types'

defineOptions({ name: 'DvFormPopup' })

const props = withDefaults(defineProps<FormPopupProps>(), {
  title: '用户电量使用',
  fields: () => [
    { label: '姓名', placeholder: '请输入姓名' },
    { label: '密码', placeholder: '请输入密码' },
  ],
  confirmText: '确 定',
  color: '#00c2ff',
  closable: true,
})

const emit = defineEmits<{
  (event: 'confirm', values: Array<{ label: string; value: string }>): void
  (event: 'close'): void
}>()

const values = ref<string[]>(props.fields.map((field) => field.value ?? ''))

watch(
  () => props.fields,
  (fields) => {
    values.value = fields.map((field) => field.value ?? '')
  },
  { deep: true },
)

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-form-color': props.color,
  '--dv-form-soft': withAlpha(props.color, 0.14),
  '--dv-form-line': withAlpha(props.color, 0.48),
  '--dv-form-glow': withAlpha(props.color, 0.35),
}))

function confirm(): void {
  emit(
    'confirm',
    props.fields.map((field, index) => ({ label: field.label, value: values.value[index] ?? '' })),
  )
}
</script>

<template>
  <div class="dv-form-popup" :style="rootStyle">
    <header class="dv-form-popup__head">
      <span class="dv-form-popup__mark" />
      <h4>{{ title }}</h4>
      <button v-if="closable" type="button" class="dv-form-popup__close" aria-label="关闭" @click="emit('close')">×</button>
    </header>

    <form class="dv-form-popup__body" @submit.prevent="confirm">
      <label v-for="(field, index) in fields" :key="field.label" class="dv-form-popup__field">
        <span>{{ field.label }}</span>
        <input v-model="values[index]" :placeholder="field.placeholder" />
      </label>
      <button type="submit" class="dv-form-popup__submit">{{ confirmText }}</button>
    </form>
  </div>
</template>

<style scoped>
.dv-form-popup {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 300px;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 0, var(--dv-form-soft), transparent 60%),
    rgba(4, 14, 28, 0.96);
  border: 1px solid var(--dv-form-line);
  box-shadow:
    0 0 22px -6px var(--dv-form-glow),
    inset 0 0 20px rgba(0, 0, 0, 0.3);
  clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);
}

.dv-form-popup__head {
  display: flex;
  gap: 8px;
  align-items: center;
  height: 38px;
  padding: 0 12px;
  border-bottom: 1px solid var(--dv-form-soft);
}

.dv-form-popup__mark {
  width: 3px;
  height: 14px;
  background: var(--dv-form-color);
  box-shadow: 0 0 6px var(--dv-form-glow);
}

.dv-form-popup__head h4 {
  flex: 1;
  margin: 0;
  font-size: 13px;
  color: var(--dv-form-color);
  letter-spacing: 0.06em;
}

.dv-form-popup__close {
  width: 20px;
  height: 20px;
  padding: 0;
  font-size: 15px;
  color: rgba(216, 243, 255, 0.55);
  cursor: pointer;
  background: transparent;
  border: none;
}

.dv-form-popup__body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
}

.dv-form-popup__field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 11px;
  color: rgba(216, 243, 255, 0.5);
}

.dv-form-popup__field input {
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 0 10px;
  font-family: inherit;
  font-size: 12px;
  color: #eafcff;
  background: rgba(0, 194, 255, 0.06);
  border: 1px solid var(--dv-form-line);
  border-radius: 2px;
  outline: none;
}

.dv-form-popup__field input:focus {
  border-color: var(--dv-form-color);
  box-shadow: 0 0 10px -4px var(--dv-form-glow);
}

.dv-form-popup__submit {
  height: 34px;
  margin-top: 4px;
  font-family: inherit;
  font-size: 13px;
  color: #04121f;
  letter-spacing: 0.12em;
  cursor: pointer;
  background: linear-gradient(90deg, var(--dv-form-color), rgba(255, 255, 255, 0.9));
  border: none;
  border-radius: 2px;
}

.dv-form-popup__submit:hover {
  filter: brightness(1.1);
}
</style>
