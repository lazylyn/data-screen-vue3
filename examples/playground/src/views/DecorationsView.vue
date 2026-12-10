<script setup lang="ts">
import {
  DvDecoration1,
  DvDecoration2,
  DvDecoration3,
  DvDecoration4,
  DvDecoration5,
  DvDecoration6,
  DvDecoration7,
  DvDecoration8,
  DvDecoration9,
  DvDecoration10,
  DvDecoration11,
  DvDecoration12,
} from '@data-screen/vue3'
import DemoCard from '../components/DemoCard.vue'
import PropsTable from '../components/PropsTable.vue'

const themeColor = ['#00c2ff', '#7cf5ff']

const demos = [
  { index: 1, component: DvDecoration1, desc: '标题下划线：虚线 + 中心脉冲圆点。' },
  { index: 2, component: DvDecoration2, desc: '折线流光：高亮线段沿路径移动。' },
  { index: 3, component: DvDecoration3, desc: '同心圆环：三层虚线环反向旋转。' },
  { index: 4, component: DvDecoration4, desc: '粒子流线：多个光点沿直线循环。' },
  { index: 5, component: DvDecoration5, desc: '点阵闪烁：行列点阵随机律动。' },
  { index: 6, component: DvDecoration6, desc: '旋转方环：三层菱形依次旋转。' },
  { index: 7, component: DvDecoration7, desc: '箭头律动：雪佛龙箭头依次点亮。' },
  { index: 8, component: DvDecoration8, desc: '旋转弧：多段弧线不同速度旋转。' },
  { index: 9, component: DvDecoration9, desc: '雷达扫描：扇形扫描线 + 目标闪烁。' },
  { index: 10, component: DvDecoration10, desc: '柱状律动：均衡器式音量条。' },
  { index: 11, component: DvDecoration11, desc: '波浪流光：正弦波 + 流动高亮。' },
  { index: 12, component: DvDecoration12, desc: '轨道环绕：双轨道光点旋转。' },
]

function codeFor(index: number): string {
  return `<dv-decoration-${index} :color="['#00c2ff', '#7cf5ff']" />`
}

const propRows = [
  { name: 'color', type: 'string[]', default: "['#00c2ff', '#00c2ff']", description: '主题色数组，第二个颜色用于渐变或强调光效。' },
  { name: 'class / style', type: 'string / object', default: '—', description: '直接作用于根节点，可控制宽度、高度与外边距。' },
  { name: 'columns / rows', type: 'number', default: '24 / 3', description: '仅 DvDecoration5 点阵组件可用。' },
  { name: 'bars', type: 'number', default: '28', description: '仅 DvDecoration10 柱状律动组件可用。' },
]
</script>

<template>
  <div>
    <section class="page-hero">
      <span class="page-hero__eyebrow">DECORATIONS · 12 COMPONENTS</span>
      <h1>装饰 Decoration</h1>
      <p>
        12 种大屏装饰元素，用于标题、面板分隔与氛围点缀。全部为 SVG / CSS 动效，不依赖第三方图表库。
      </p>
    </section>

    <div class="demo-grid">
      <DemoCard
        v-for="demo in demos"
        :key="demo.index"
        :title="`Decoration${demo.index}`"
        :description="demo.desc"
        :code="codeFor(demo.index)"
        height="120px"
      >
        <div class="decoration-stage">
          <component :is="demo.component" class="decoration-demo" :style="{ height: '90px' }" :color="themeColor" />
        </div>
      </DemoCard>
    </div>

    <PropsTable :rows="propRows" title="公共 API（全部装饰组件）" />
  </div>
</template>

<style scoped>
.decoration-stage {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  width: 100%;
}

.decoration-demo {
  width: 100%;
  max-width: 460px;
}
</style>
