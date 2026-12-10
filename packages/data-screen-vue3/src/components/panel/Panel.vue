<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { PanelProps } from './types'

defineOptions({ name: 'DvPanel' })

const props = withDefaults(defineProps<PanelProps>(), {
  variant: 'translucent',
  title: '面板标题',
  color: '#00c2ff',
})

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-panel-color': props.color,
  '--dv-panel-line': withAlpha(props.color, 0.45),
  '--dv-panel-soft': withAlpha(props.color, 0.14),
  '--dv-panel-glow': withAlpha(props.color, 0.4),
}))

const corners = ['tl', 'tr', 'bl', 'br'] as const
</script>

<template>
  <div class="dv-panel" :class="`is-${variant}`" :style="rootStyle">
    <template v-if="variant === 'titled'">
      <div class="dv-panel__head">
        <slot name="title">{{ title }}</slot>
      </div>
    </template>

    <template v-if="variant === 'corner'">
      <span
        v-for="corner in corners"
        :key="corner"
        class="dv-panel__corner"
        :class="`is-${corner}`"
        aria-hidden="true"
      />
    </template>

    <div class="dv-panel__body">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.dv-panel {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 60px;
  color: #d8f3ff;
}

.dv-panel__body {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 14px;
  overflow: hidden;
}

/* 内发光 */
.dv-panel.is-glow {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid var(--dv-panel-soft);
  box-shadow: inset 0 0 48px var(--dv-panel-glow);
}

/* 半透明面板 */
.dv-panel.is-translucent {
  border: 1px solid var(--dv-panel-line);
  border-radius: 10px;
  background: linear-gradient(
    180deg,
    var(--dv-panel-soft),
    rgba(0, 180, 220, 0.06) 40%,
    rgba(0, 180, 220, 0.06) 60%,
    var(--dv-panel-soft)
  );
  box-shadow: inset 0 0 22px var(--dv-panel-soft);
}

/* 带标题栏 */
.dv-panel.is-titled {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.45);
}

.dv-panel__head {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  height: 34px;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: rgba(255, 255, 255, 0.78);
  background: linear-gradient(180deg, #001720, #00263e);
  border: 1px solid rgba(0, 120, 160, 0.35);
  border-bottom: none;
}

.dv-panel.is-titled .dv-panel__body {
  height: auto;
  min-height: 0;
  flex: 1;
  background: rgba(0, 0, 0, 0.32);
  border: 1px solid rgba(0, 110, 150, 0.38);
}

/* 四角边框 */
.dv-panel.is-corner {
  background: radial-gradient(circle at 50% 0, var(--dv-panel-soft), transparent 60%);
  box-shadow: inset 0 0 26px var(--dv-panel-soft);
}

.dv-panel__corner {
  position: absolute;
  width: 26px;
  height: 26px;
  border-style: solid;
  border-color: var(--dv-panel-color);
  filter: drop-shadow(0 0 4px var(--dv-panel-glow));
  pointer-events: none;
}

.dv-panel__corner.is-tl {
  top: 0;
  left: 0;
  border-width: 2px 0 0 2px;
}

.dv-panel__corner.is-tr {
  top: 0;
  right: 0;
  border-width: 2px 2px 0 0;
}

.dv-panel__corner.is-bl {
  bottom: 0;
  left: 0;
  border-width: 0 0 2px 2px;
}

.dv-panel__corner.is-br {
  right: 0;
  bottom: 0;
  border-width: 0 2px 2px 0;
}

/* 切角面板 */
.dv-panel.is-cut {
  border-radius: 4px;
  background: linear-gradient(135deg, var(--dv-panel-soft), rgba(5, 11, 24, 0.55) 45%);
  box-shadow: inset 0 0 0 1px var(--dv-panel-line);
  clip-path: polygon(16px 0, 100% 0, 100% 100%, calc(100% - 16px) 100%, 0 100%, 0 16px);
}

.dv-panel.is-cut::after {
  position: absolute;
  top: 0;
  left: 0;
  width: 16px;
  height: 16px;
  background: var(--dv-panel-line);
  content: '';
  clip-path: polygon(0 0, 0 100%, 100% 0);
  pointer-events: none;
}
</style>
