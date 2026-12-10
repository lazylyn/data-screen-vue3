<script setup lang="ts">
import { computed } from 'vue'
import DvBackground from '../background/Background.vue'
import DvTitleBar from '../title-bar/TitleBar.vue'
import type { ScreenLayoutProps } from './types'

defineOptions({ name: 'DvScreenLayout' })

const props = withDefaults(defineProps<ScreenLayoutProps>(), {
  title: '数据可视化大屏',
  subtitle: '',
  color: '#00c2ff',
  leftWidth: 420,
  rightWidth: 420,
  background: true,
})

const bodyStyle = computed<Record<string, string>>(() => ({
  gridTemplateColumns: `${Math.max(240, props.leftWidth)}px minmax(0, 1fr) ${Math.max(240, props.rightWidth)}px`,
}))
</script>

<template>
  <div class="dv-screen-layout">
    <DvBackground v-if="background" class="dv-screen-layout__bg" :color="color" :backgroundColor="'#050b18'">
      <div class="dv-screen-layout__inner">
        <header class="dv-screen-layout__header">
          <slot name="header">
            <DvTitleBar :title="title" :subtitle="subtitle" variant="main" :color="color" />
          </slot>
        </header>

        <main class="dv-screen-layout__body" :style="bodyStyle">
          <aside class="dv-screen-layout__column is-left">
            <slot name="left" />
          </aside>
          <section class="dv-screen-layout__column is-center">
            <slot />
          </section>
          <aside class="dv-screen-layout__column is-right">
            <slot name="right" />
          </aside>
        </main>

        <footer v-if="$slots.footer" class="dv-screen-layout__footer">
          <slot name="footer" />
        </footer>
      </div>
    </DvBackground>

    <div v-else class="dv-screen-layout__inner is-plain">
      <header class="dv-screen-layout__header">
        <slot name="header">
          <DvTitleBar :title="title" :subtitle="subtitle" variant="main" :color="color" />
        </slot>
      </header>
      <main class="dv-screen-layout__body" :style="bodyStyle">
        <aside class="dv-screen-layout__column is-left"><slot name="left" /></aside>
        <section class="dv-screen-layout__column is-center"><slot /></section>
        <aside class="dv-screen-layout__column is-right"><slot name="right" /></aside>
      </main>
      <footer v-if="$slots.footer" class="dv-screen-layout__footer"><slot name="footer" /></footer>
    </div>
  </div>
</template>

<style scoped>
.dv-screen-layout {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 300px;
  overflow: hidden;
  background: #050b18;
}

.dv-screen-layout__bg {
  position: absolute;
  inset: 0;
}

.dv-screen-layout__inner {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 14px;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 18px 26px 14px;
}

.dv-screen-layout__header {
  z-index: 2;
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  height: 78px;
}

.dv-screen-layout__body {
  display: grid;
  flex: 1;
  gap: 16px;
  min-height: 0;
}

.dv-screen-layout__column {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
  min-height: 0;
  padding-top: 10px;
}

.dv-screen-layout__column.is-left > :deep(*),
.dv-screen-layout__column.is-right > :deep(*) {
  min-height: 0;
}

.dv-screen-layout__footer {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  height: 30px;
  overflow: hidden;
}
</style>
