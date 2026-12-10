<script setup lang="ts">
import {
  DvBorderBox1,
  DvBorderBox2,
  DvBorderBox3,
  DvBorderBox4,
  DvBorderBox5,
  DvBorderBox6,
  DvBorderBox7,
  DvBorderBox8,
  DvBorderBox9,
  DvBorderBox10,
  DvBorderBox11,
  DvBorderBox12,
  DvBorderBox13,
} from '@data-screen/vue3'
import DemoCard from '../components/DemoCard.vue'
import PropsTable from '../components/PropsTable.vue'

const themeColor = ['#00c2ff', '#7cf5ff']

const demos = [
  { index: 1, component: DvBorderBox1, desc: '细线边框 + 四角高亮，最简洁的基础款。' },
  { index: 2, component: DvBorderBox2, desc: '细线 + 四角方块节点，带内发光。' },
  { index: 3, component: DvBorderBox3, desc: '四边流光沿边框循环移动。' },
  { index: 4, component: DvBorderBox4, desc: '斜切角双线框，适合科技面板。' },
  { index: 5, component: DvBorderBox5, desc: '双层线框 + 顶部高光。' },
  { index: 6, component: DvBorderBox6, desc: '四角与四边中点共 8 个菱形节点。' },
  { index: 7, component: DvBorderBox7, desc: '对角斜切，带顶部强调光条。' },
  { index: 8, component: DvBorderBox8, desc: '科技感角括号 + 边缘渐变线。' },
  { index: 9, component: DvBorderBox9, desc: 'HUD 角标、中心刻度与内层虚线。' },
  { index: 10, component: DvBorderBox10, desc: '角括号 + 自上而下的扫描线。' },
  { index: 11, component: DvBorderBox11, desc: '流动虚线边框 + 四角实心块。' },
  { index: 12, component: DvBorderBox12, desc: '四角辉光 + 顶部菱形缺口。' },
  { index: 13, component: DvBorderBox13, desc: '圆角渐变边框，适合卡片式面板。' },
]

function codeFor(index: number): string {
  return `<dv-border-box-${index} :color="['#00c2ff', '#7cf5ff']">
  <div class="panel">内容</div>
</dv-border-box-${index}>`
}

const propRows = [
  { name: 'color', type: 'string[]', default: "['#00c2ff', '#00c2ff']", description: '主题色数组，第一个为主色，第二个用于渐变 / 流动光效。' },
  { name: 'backgroundColor', type: 'string', default: 'transparent', description: '内容区背景色，默认透明，可透出大屏底图。' },
  { name: '默认插槽', type: 'slot', default: '—', description: '面板内容，组件自带内边距与 overflow: hidden。' },
]
</script>

<template>
  <div>
    <section class="page-hero">
      <span class="page-hero__eyebrow">BORDERS · 13 COMPONENTS</span>
      <h1>边框 BorderBox</h1>
      <p>
        13 种大屏边框，全部为纯 SVG / CSS 实现，颜色通过 <code>color</code> 数组注入，内容通过默认插槽填充。
        适合包裹指标卡、图表、列表等面板。
      </p>
    </section>

    <div class="demo-grid">
      <DemoCard
        v-for="demo in demos"
        :key="demo.index"
        :title="`BorderBox${demo.index}`"
        :description="demo.desc"
        :code="codeFor(demo.index)"
        height="220px"
      >
        <component :is="demo.component" class="border-demo" :color="themeColor">
          <div class="border-demo__content">
            <strong>BorderBox{{ demo.index }}</strong>
            <span>DATA SCREEN UI</span>
          </div>
        </component>
      </DemoCard>
    </div>

    <PropsTable :rows="propRows" title="公共 API（全部边框组件）" />
  </div>
</template>

<style scoped>
.border-demo {
  width: 100%;
  height: 180px;
}

.border-demo__content {
  display: flex;
  flex-direction: column;
  gap: 5px;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #cfe8ff;
}

.border-demo__content strong {
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-shadow: 0 0 14px rgba(0, 194, 255, 0.45);
}

.border-demo__content span {
  font-size: 10px;
  color: rgba(124, 245, 255, 0.45);
  letter-spacing: 0.22em;
}

.page-hero code {
  padding: 1px 5px;
  font-family: 'JetBrains Mono', Consolas, monospace;
  font-size: 12px;
  color: #0b7fbe;
  background: #eaf8ff;
  border-radius: 3px;
}
</style>
