<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

interface DocSelectOption {
  label: string
  value: string | number
}

const props = defineProps<{
  modelValue?: string | number
  options?: DocSelectOption[]
}>()

const emit = defineEmits<{
  (event: 'update:modelValue', value: string | number): void
}>()

const open = ref(false)
const root = ref<HTMLElement | null>(null)

const options = computed(() => props.options ?? [])

const currentLabel = computed(
  () => options.value.find((item) => item.value === props.modelValue)?.label ?? String(props.modelValue ?? ''),
)

function toggle(): void {
  open.value = !open.value
}

function select(value: string | number): void {
  emit('update:modelValue', value)
  open.value = false
}

function onDocumentClick(event: MouseEvent): void {
  if (!root.value) return
  if (!root.value.contains(event.target as Node)) open.value = false
}

onMounted(() => document.addEventListener('click', onDocumentClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocumentClick))
</script>

<template>
  <div ref="root" class="doc-select">
    <button type="button" class="doc-select__trigger" :aria-expanded="open" @click.stop="toggle">
      <span>{{ currentLabel }}</span>
      <svg class="doc-select__chevron" :class="{ 'is-open': open }" viewBox="0 0 12 12" aria-hidden="true">
        <path d="m2.5 4.5 3.5 3.5 3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <Transition name="doc-select-fade">
      <ul v-if="open" class="doc-select__menu" role="listbox">
        <li
          v-for="item in options"
          :key="item.value"
          class="doc-select__option"
          :class="{ 'is-active': item.value === modelValue }"
          role="option"
          :aria-selected="item.value === modelValue"
          @click.stop="select(item.value)"
        >
          {{ item.label }}
        </li>
      </ul>
    </Transition>
  </div>
</template>

<style scoped>
.doc-select {
  position: relative;
  display: inline-block;
  min-width: 132px;
  vertical-align: middle;
}

.doc-select__trigger {
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  width: 100%;
  padding: 7px 10px 7px 12px;
  font-family: inherit;
  font-size: 12px;
  color: #0b6a91;
  letter-spacing: 0.02em;
  cursor: pointer;
  background: #f4fbff;
  border: 1px solid #cfe8ff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(15, 42, 74, 0.05);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.doc-select__trigger:hover {
  border-color: #8fd4f5;
  box-shadow: 0 4px 12px rgba(11, 106, 145, 0.1);
}

.doc-select__trigger:focus-visible {
  outline: none;
  border-color: #39b8e8;
  box-shadow: 0 0 0 3px rgba(57, 184, 232, 0.16);
}

.doc-select__chevron {
  flex: none;
  width: 12px;
  height: 12px;
  color: #39a9d6;
  transition: transform 0.2s ease;
}

.doc-select__chevron.is-open {
  transform: rotate(180deg);
}

.doc-select__menu {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 60;
  display: flex;
  flex-direction: column;
  gap: 2px;
  box-sizing: border-box;
  min-width: 100%;
  padding: 5px;
  margin: 0;
  list-style: none;
  background: #ffffff;
  border: 1px solid #d6e8f5;
  border-radius: 8px;
  box-shadow: 0 12px 30px rgba(15, 42, 74, 0.14);
}

.doc-select__option {
  padding: 6px 10px;
  font-size: 12px;
  color: #33566b;
  white-space: nowrap;
  cursor: pointer;
  border-radius: 5px;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.doc-select__option:hover {
  color: #0b6a91;
  background: #eef9ff;
}

.doc-select__option.is-active {
  color: #ffffff;
  background: #39b8e8;
}

.doc-select-fade-enter-active,
.doc-select-fade-leave-active {
  transition: opacity 0.16s ease, transform 0.16s ease;
}

.doc-select-fade-enter-from,
.doc-select-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
