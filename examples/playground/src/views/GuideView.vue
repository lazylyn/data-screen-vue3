<script setup lang="ts">
import CodeBlock from '../components/CodeBlock.vue'

const installCode = `# 从 npm 安装
npm install @data-screen/vue3

# 使用 DvCharts 时再安装 echarts
npm install echarts`

const usageCode = `import { createApp } from 'vue'
import DataScreenVue3 from '@data-screen/vue3'
import '@data-screen/vue3/style.css'
import App from './App.vue'

createApp(App).use(DataScreenVue3).mount('#app')`

const onDemandCode = `import { DvBorderBox8, DvDecoration9, DvDigitalFlop } from '@data-screen/vue3'
import '@data-screen/vue3/style.css'`

const exampleCode = `<template>
  <DvFullScreenContainer :width="1920" :height="1080" background-color="#050b18">
    <DvBorderBox8 :color="['#00c2ff', '#7cf5ff']">
      <DvDigitalFlop :value="128456" suffix=" 人次" :font-size="36" />
    </DvBorderBox8>
  </DvFullScreenContainer>
</template>`

const themeCode = `<!-- 边框：第一个颜色为主色，第二个颜色用于渐变 / 流光 -->
<dv-border-box-3 :color="['#00c2ff', '#7cf5ff']" />

<!-- 装饰 -->
<dv-decoration-9 :color="['#00c2ff', '#7cf5ff']" />`

const typeCode = `import type { ScrollBoardProps, ActiveRingChartProps } from '@data-screen/vue3'`

const fullScreenCode = `<DvFullScreenContainer :width="1920" :height="1080" background-color="#050b18">
  <!-- 1920 × 1080 设计稿内容，会自动等比缩放 -->
  <router-view />
</DvFullScreenContainer>`
</script>

<template>
  <div class="guide">
    <section class="page-hero">
      <span class="page-hero__eyebrow">GETTING STARTED</span>
      <h1>安装 & 快速开始</h1>
      <p>@data-screen/vue3 是一套 Vue 3 + TypeScript 的大屏组件库，支持全量注册与按需引入。组件样式统一打包为 style.css，只需引入一次。</p>
    </section>

    <section class="guide-section">
      <h2>环境要求</h2>
      <ul class="guide-list">
        <li>Vue <code>^3.3</code></li>
        <li>Node.js <code>≥ 18.18</code>（Vite 5 构建要求）</li>
        <li>现代浏览器（Chrome / Edge 90+）</li>
      </ul>
    </section>

    <section class="guide-section">
      <h2>安装</h2>
      <CodeBlock :code="installCode" />
    </section>

    <section class="guide-section">
      <h2>全量注册</h2>
      <p>适合快速接入，所有组件会注册为全局组件。</p>
      <CodeBlock :code="usageCode" />
    </section>

    <section class="guide-section">
      <h2>按需引入</h2>
      <p>配合 Vite / Rollup 的 tree-shaking，只打包实际使用的组件。</p>
      <CodeBlock :code="onDemandCode" />
    </section>

    <section class="guide-section">
      <h2>使用示例</h2>
      <CodeBlock :code="exampleCode" />
    </section>

    <section class="guide-section">
      <h2>主题色</h2>
      <p>边框与装饰通过 <code>color</code> 数组控制颜色，无需覆盖 CSS；数据组件通过 <code>color</code> / <code>colors</code> 控制。</p>
      <CodeBlock :code="themeCode" />
    </section>

    <section class="guide-section">
      <h2>TypeScript</h2>
      <p>所有组件均导出 Props 类型，可在组合式函数或二次封装中直接引用。</p>
      <CodeBlock :code="typeCode" />
    </section>

    <section id="fullscreen" class="guide-section">
      <h2>全屏容器 DvFullScreenContainer</h2>
      <p>
        大屏根容器，按 <code>width × height</code> 设计稿渲染，并监听浏览器尺寸等比缩放，适合 1920×1080 设计稿适配任意分辨率。
      </p>
      <ul class="guide-list">
        <li><code>width / height</code>：设计稿尺寸，默认 1920 × 1080</li>
        <li><code>backgroundColor</code>：容器背景色</li>
        <li><code>autoScale</code>：是否自动等比缩放，默认 true</li>
      </ul>
      <CodeBlock :code="fullScreenCode" />
    </section>

    <section class="guide-section">
      <h2>常见问题</h2>
      <div class="faq">
        <div class="faq__item">
          <strong>大屏在不同分辨率下变形？</strong>
          <p>用 <code>DvFullScreenContainer</code> 包裹整屏内容，组件会按 1920×1080 设计稿等比缩放并监听容器尺寸。</p>
        </div>
        <div class="faq__item">
          <strong>只用了边框/装饰，需要安装 echarts 吗？</strong>
          <p>不需要。只有 <code>DvCharts</code> 会动态加载 echarts，其他组件均为纯 SVG / CSS 实现。</p>
        </div>
        <div class="faq__item">
          <strong>为什么样式不生效？</strong>
          <p>请确认引入了 <code>@data-screen/vue3/style.css</code>，且只引入一次。</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.guide {
  max-width: 880px;
}

.guide-section {
  margin-top: 30px;
}

.guide-section h2 {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 650;
  color: #16263b;
}

.guide-section p {
  margin: 0 0 12px;
  font-size: 12.5px;
  line-height: 1.75;
  color: #61748c;
}

.guide-section .code-block {
  border: 1px solid #12213a;
  border-radius: 10px;
}

.guide-list {
  padding-left: 18px;
  margin: 0;
  font-size: 12.5px;
  line-height: 2;
  color: #4a5b70;
}

.guide-list code,
.guide-section p code,
.faq__item code {
  padding: 1px 5px;
  font-family: 'JetBrains Mono', Consolas, monospace;
  font-size: 11.5px;
  color: #0b7fbe;
  background: #eaf8ff;
  border-radius: 3px;
}

.faq {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.faq__item {
  padding: 14px 16px;
  background: #ffffff;
  border: 1px solid #e6edf5;
  border-radius: 8px;
}

.faq__item strong {
  font-size: 12.5px;
  color: #1f2d3d;
}

.faq__item p {
  margin: 6px 0 0;
  font-size: 12px;
}
</style>
