<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(defineProps<{ code: string; language?: string }>(), {
  language: 'html',
})

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copy(): Promise<void> {
  try {
    await navigator.clipboard.writeText(props.code)
  } catch {
    const textarea = document.createElement('textarea')
    textarea.value = props.code
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    textarea.remove()
  }
  copied.value = true
  clearTimeout(timer)
  timer = setTimeout(() => {
    copied.value = false
  }, 1600)
}
</script>

<template>
  <div class="code-block">
    <button class="code-block__copy" type="button" @click="copy">{{ copied ? '已复制' : '复制' }}</button>
    <pre><code>{{ code }}</code></pre>
  </div>
</template>

<style scoped>
.code-block {
  position: relative;
  padding: 12px 14px;
  overflow: auto;
  background: #0a1220;
  border-top: 1px solid rgba(0, 194, 255, 0.12);
}

.code-block__copy {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 3px 8px;
  font-size: 10px;
  color: rgba(207, 232, 255, 0.6);
  cursor: pointer;
  background: rgba(0, 194, 255, 0.08);
  border: 1px solid rgba(0, 194, 255, 0.18);
  border-radius: 4px;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.code-block__copy:hover {
  color: #7cf5ff;
  background: rgba(0, 194, 255, 0.16);
}

pre {
  margin: 0;
  overflow-x: auto;
}

code {
  display: block;
  padding-right: 52px;
  font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
  font-size: 11.5px;
  line-height: 1.65;
  color: #9ad8ff;
  white-space: pre;
}
</style>
