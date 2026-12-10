<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { DvDialog, type DialogVariant } from '@data-screen/vue3'
import { componentDocs } from '../docs/registry'
import { menuLabelFor } from '../docs/menu'
import CodeBlock from '../components/CodeBlock.vue'
import DocSelect from '../components/DocSelect.vue'
import PropsTable from '../components/PropsTable.vue'

const route = useRoute()

const index = computed(() => componentDocs.findIndex((item) => item.id === route.params.id))
const doc = computed(() => componentDocs[index.value])
const prev = computed(() => (index.value > 0 ? componentDocs[index.value - 1] : undefined))
const next = computed(() =>
  index.value >= 0 && index.value < componentDocs.length - 1 ? componentDocs[index.value + 1] : undefined,
)

const flopValue = ref(128456)
const waterValue = ref(68)
const percentValue = ref(86)
const buttonVariant = ref('primary')
const glassVariant = ref('glass')
const glassShape = ref('slant')
const panelVariant = ref('translucent')
const titleBarVariant = ref('tech')
const iconVariant = ref('pedestal')
const frameVariant = ref('corner')
const smallTitleVariant = ref('block')
const techTitleVariant = ref('wing')
const indicatorVariant = ref('icon-left')
const dialogOpen = ref(false)
const dialogVariant = ref<DialogVariant>('primary')

const dialogAccent = computed(() => {
  const palette: Record<DialogVariant, string> = {
    primary: '#00c2ff',
    success: '#2fe6a8',
    warning: '#ffb347',
    danger: '#ff4d5e',
  }
  return palette[dialogVariant.value]
})
const markerShape = ref('pin')
const markerType = ref('normal')
const pointVariant = ref(1)
const badgeType = ref('normal')
const metricShape = ref('hex')
const statusType = ref('warning')
const metricRowVariant = ref('card')
const riskLevel = ref('light')
const titleTabValue = ref('day')
const titleNavValue = ref('overview')
const bannerVariant = ref('neon')
const companyVariant = ref('company')

const markerShapes = [
  'pin',
  'diamond',
  'bar',
  'dot',
  'cube',
  'cylinder',
  'cone',
  'chevron',
  'ring',
  'triangle',
  'plate',
  'square',
  'user',
  'building',
  'parking',
  'arrow',
  'beacon',
  'label',
] as const

const markerTypes = ['normal', 'success', 'warning', 'danger'] as const

const menuLabel = computed(() => (doc.value ? menuLabelFor(doc.value.id) : '其他组件'))

const demoCode = computed(() => {
  const item = doc.value
  if (!item) return ''

  let code = item.code
  const setAttr = (name: string, value: string): void => {
    code = code.replace(new RegExp(`${name}="[^"]*"`), `${name}="${value}"`)
  }

  switch (item.id) {
    case 'button':
      setAttr('variant', buttonVariant.value)
      break
    case 'panel':
      setAttr('variant', panelVariant.value)
      break
    case 'title-bar':
      setAttr('variant', titleBarVariant.value)
      break
    case 'icon-frame':
      setAttr('variant', iconVariant.value)
      break
    case 'frame':
      setAttr('variant', frameVariant.value)
      break
    case 'small-title':
      setAttr('variant', smallTitleVariant.value)
      break
    case 'tech-title':
      setAttr('variant', techTitleVariant.value)
      break
    case 'indicator-card':
      setAttr('variant', indicatorVariant.value)
      break
    case 'dialog':
      setAttr('variant', dialogVariant.value)
      break
    case 'metric-badge':
      setAttr('shape', metricShape.value)
      break
    case 'status-tag':
      setAttr('type', statusType.value)
      break
    case 'metric-row':
      setAttr('variant', metricRowVariant.value)
      break
    case 'risk-tag':
      setAttr('level', riskLevel.value)
      break
    case 'marker':
      setAttr('shape', markerShape.value)
      setAttr('type', markerType.value)
      break
    case 'badge':
      setAttr('type', badgeType.value)
      break
    default:
      break
  }

  return code
})

const demoProps = computed<Record<string, unknown>>(() => {
  if (!doc.value) return {}
  const base = doc.value.demoProps
  if (doc.value.id === 'digital-flop') return { ...base, value: flopValue.value }
  if (doc.value.id === 'water-level-pond') return { ...base, value: waterValue.value }
  if (doc.value.id === 'percent-pond') return { ...base, value: percentValue.value }
  if (doc.value.id === 'button') return { ...base, variant: buttonVariant.value }
  if (doc.value.id === 'glass-button') return { ...base, variant: glassVariant.value, shape: glassShape.value }
  if (doc.value.id === 'panel') return { ...base, variant: panelVariant.value }
  if (doc.value.id === 'title-bar') return { ...base, variant: titleBarVariant.value }
  if (doc.value.id === 'icon-frame') return { ...base, variant: iconVariant.value }
  if (doc.value.id === 'frame') return { ...base, variant: frameVariant.value }
  if (doc.value.id === 'small-title') return { ...base, variant: smallTitleVariant.value }
  if (doc.value.id === 'tech-title') return { ...base, variant: techTitleVariant.value }
  if (doc.value.id === 'indicator-card') return { ...base, variant: indicatorVariant.value }
  if (doc.value.id === 'dialog') return { ...base, variant: dialogVariant.value }
  if (doc.value.id === 'metric-badge') return { ...base, shape: metricShape.value }
  if (doc.value.id === 'status-tag') return { ...base, type: statusType.value }
  if (doc.value.id === 'metric-row') return { ...base, variant: metricRowVariant.value }
  if (doc.value.id === 'risk-tag') return { ...base, level: riskLevel.value }
  if (doc.value.id === 'title-tabs') return { ...base, modelValue: titleTabValue.value }
  if (doc.value.id === 'title-nav') return { ...base, modelValue: titleNavValue.value }
  if (doc.value.id === 'banner-title') return { ...base, variant: bannerVariant.value }
  if (doc.value.id === 'company-title') return { ...base, variant: companyVariant.value, modelValue: titleNavValue.value }
  if (doc.value.id === 'marker') return { ...base, shape: markerShape.value, type: markerType.value }
  if (doc.value.id === 'point-marker') return { ...base, variant: pointVariant.value }
  if (doc.value.id === 'badge') return { ...base, type: badgeType.value }
  return base
})

const demoStyle = computed(() => {
  const style: Record<string, string> = { width: '100%' }
  if (!doc.value) return style
  if (doc.value.category === 'decoration') {
    style.maxWidth = '760px'
    style.height = '90px'
    return style
  }
  if (doc.value.id === 'button') {
    style.width = 'auto'
    style.height = 'auto'
    return style
  }
  if (doc.value.id === 'icon-frame') {
    style.width = 'auto'
    style.height = 'auto'
    return style
  }
  if (doc.value.id === 'status-tag') {
    style.width = 'auto'
    style.height = 'auto'
    return style
  }
  if (doc.value.id === 'metric-row' || doc.value.id === 'risk-tag') {
    style.width = 'auto'
    style.height = 'auto'
    return style
  }
  if (doc.value.id === 'marker' || doc.value.id === 'badge') {
    style.width = 'auto'
    style.height = 'auto'
    return style
  }
  if (doc.value.id === 'point-marker') {
    style.width = 'auto'
    style.height = 'auto'
    return style
  }
  if (doc.value.id === 'label' || doc.value.id === 'plate') {
    style.width = 'auto'
    style.height = 'auto'
    return style
  }
  if (doc.value.id === 'glass-button' || doc.value.id === 'pedestal') {
    style.width = 'auto'
    style.height = 'auto'
    return style
  }
  if (doc.value.id === 'stat-card') {
    style.width = '340px'
    style.maxWidth = '100%'
    style.height = 'auto'
    return style
  }
  if (doc.value.id === 'indicator-card') {
    style.width = '420px'
    style.maxWidth = '100%'
    style.height = 'auto'
    return style
  }
  if (doc.value.id === 'holo-card') {
    style.width = '560px'
    style.maxWidth = '100%'
    style.height = '100%'
    return style
  }
  if (doc.value.id === 'small-title') {
    style.width = '560px'
    style.maxWidth = '100%'
    style.height = 'auto'
    return style
  }
  if (doc.value.id === 'tech-title') {
    style.width = '700px'
    style.maxWidth = '100%'
    style.height = 'auto'
    return style
  }
  style.height = '100%'
  return style
})

function randomize(): void {
  flopValue.value = Math.round(50000 + Math.random() * 160000)
}

function statusClass(status: string): string {  if (status === '处理中') return 'is-warning'
  if (status === '已办结') return 'is-success'
  if (status === '待处置') return 'is-danger'
  return ''
}

function onDemoUpdate(value: unknown): void {
  if (doc.value?.id === 'title-tabs') titleTabValue.value = String(value)
  if (doc.value?.id === 'title-nav') titleNavValue.value = String(value)
  if (doc.value?.id === 'company-title') titleNavValue.value = String(value)
}

onMounted(() => {
  const variant = new URLSearchParams(window.location.search).get('variant')
  if (variant && ['primary', 'success', 'warning', 'danger'].includes(variant)) {
    dialogVariant.value = variant as DialogVariant
  }
  if (variant && doc.value?.id === 'indicator-card') {
    indicatorVariant.value = variant
  }
  if (route.hash === '#preview' && doc.value?.id === 'dialog') dialogOpen.value = true
})
</script>

<template>
  <div v-if="doc" class="detail">
    <div class="detail__crumb">
      <router-link to="/">组件库</router-link>
      <span>/</span>
      <router-link to="/">
        {{ menuLabel }}
      </router-link>
      <span>/</span>
      <strong>{{ doc.name }}</strong>
    </div>

    <header class="detail__head">
      <div class="detail__intro">
        <span class="detail__badge">{{ menuLabel }}</span>
        <h1>{{ doc.name }}<em>{{ doc.title }}</em></h1>
        <p>{{ doc.description }}</p>
      </div>
      <div class="detail__actions">
        <DocSelect v-if="doc.id === 'button'" v-model="buttonVariant" :options="[{ label: 'primary', value: 'primary' }, { label: 'secondary', value: 'secondary' }, { label: 'success', value: 'success' }, { label: 'error', value: 'error' }, { label: 'default', value: 'default' }]" />
        <DocSelect v-if="doc.id === 'glass-button'" v-model="glassVariant" :options="[{ label: 'glass', value: 'glass' }, { label: 'outline', value: 'outline' }, { label: 'solid', value: 'solid' }]" />
        <DocSelect v-if="doc.id === 'glass-button'" v-model="glassShape" :options="[{ label: 'slant', value: 'slant' }, { label: 'rect', value: 'rect' }, { label: 'hex', value: 'hex' }, { label: 'arrow', value: 'arrow' }, { label: 'capsule', value: 'capsule' }, { label: 'notch', value: 'notch' }, { label: 'bracket', value: 'bracket' }, { label: 'step', value: 'step' }]" />
        <DocSelect v-if="doc.id === 'panel'" v-model="panelVariant" :options="[{ label: 'glow', value: 'glow' }, { label: 'translucent', value: 'translucent' }, { label: 'titled', value: 'titled' }, { label: 'corner', value: 'corner' }, { label: 'cut', value: 'cut' }]" />
        <DocSelect v-if="doc.id === 'title-bar'" v-model="titleBarVariant" :options="[{ label: 'tech', value: 'tech' }, { label: 'arrow', value: 'arrow' }, { label: 'capsule', value: 'capsule' }, { label: 'line', value: 'line' }, { label: 'gradient', value: 'gradient' }, { label: 'main', value: 'main' }, { label: 'nav', value: 'nav' }, { label: 'glow', value: 'glow' }]" />
        <DocSelect v-if="doc.id === 'icon-frame'" v-model="iconVariant" :options="[{ label: 'pedestal', value: 'pedestal' }, { label: 'hex', value: 'hex' }, { label: 'circle', value: 'circle' }]" />
        <DocSelect v-if="doc.id === 'frame'" v-model="frameVariant" :options="[{ label: 'corner', value: 'corner' }, { label: 'notch', value: 'notch' }, { label: 'asym', value: 'asym' }, { label: 'tab', value: 'tab' }, { label: 'segment', value: 'segment' }, { label: 'dotted', value: 'dotted' }, { label: 'grid', value: 'grid' }, { label: 'bracket', value: 'bracket' }]" />
        <DocSelect v-if="doc.id === 'small-title'" v-model="smallTitleVariant" :options="[{ label: 'block', value: 'block' }, { label: 'angle', value: 'angle' }, { label: 'arrow', value: 'arrow' }, { label: 'bracket', value: 'bracket' }, { label: 'line', value: 'line' }, { label: 'dotted', value: 'dotted' }, { label: 'gradient', value: 'gradient' }, { label: 'slash', value: 'slash' }, { label: 'dot', value: 'dot' }, { label: 'date', value: 'date' }, { label: 'wing', value: 'wing' }, { label: 'split', value: 'split' }]" />
        <DocSelect v-if="doc.id === 'tech-title'" v-model="techTitleVariant" :options="[{ label: 'wing', value: 'wing' }, { label: 'double', value: 'double' }, { label: 'chevron', value: 'chevron' }, { label: 'slant', value: 'slant' }, { label: 'underline', value: 'underline' }, { label: 'node', value: 'node' }, { label: 'step', value: 'step' }, { label: 'arrow', value: 'arrow' }]" />
        <DocSelect v-if="doc.id === 'indicator-card'" v-model="indicatorVariant" :options="[{ label: 'icon-left', value: 'icon-left' }, { label: 'icon-top', value: 'icon-top' }, { label: 'glass', value: 'glass' }, { label: 'outline', value: 'outline' }, { label: 'gradient', value: 'gradient' }, { label: 'dual', value: 'dual' }, { label: 'triple', value: 'triple' }, { label: 'ring', value: 'ring' }, { label: 'bracket', value: 'bracket' }]" />
        <DocSelect v-if="doc.id === 'marker'" v-model="markerShape" :options="[{ label: 'pin', value: 'pin' }, { label: 'diamond', value: 'diamond' }, { label: 'bar', value: 'bar' }, { label: 'dot', value: 'dot' }, { label: 'cube', value: 'cube' }, { label: 'cylinder', value: 'cylinder' }, { label: 'cone', value: 'cone' }, { label: 'chevron', value: 'chevron' }, { label: 'ring', value: 'ring' }, { label: 'triangle', value: 'triangle' }, { label: 'plate', value: 'plate' }, { label: 'square', value: 'square' }, { label: 'user', value: 'user' }, { label: 'building', value: 'building' }, { label: 'parking', value: 'parking' }, { label: 'arrow', value: 'arrow' }, { label: 'beacon', value: 'beacon' }, { label: 'label', value: 'label' }]" />
        <DocSelect v-if="doc.id === 'marker'" v-model="markerType" :options="[{ label: 'normal', value: 'normal' }, { label: 'success', value: 'success' }, { label: 'warning', value: 'warning' }, { label: 'danger', value: 'danger' }, { label: 'info', value: 'info' }]" />
        <DocSelect v-if="doc.id === 'badge'" v-model="badgeType" :options="[{ label: 'normal', value: 'normal' }, { label: 'success', value: 'success' }, { label: 'warning', value: 'warning' }, { label: 'danger', value: 'danger' }, { label: 'info', value: 'info' }]" />
        <DocSelect
          v-if="doc.id === 'point-marker'"
          v-model="pointVariant"
          :options="[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((n) => ({ label: String(n), value: n }))"
        />
        <DocSelect v-if="doc.id === 'dialog'" v-model="dialogVariant" :options="[{ label: 'primary', value: 'primary' }, { label: 'success', value: 'success' }, { label: 'warning', value: 'warning' }, { label: 'danger', value: 'danger' }]" />
        <DocSelect v-if="doc.id === 'metric-badge'" v-model="metricShape" :options="[{ label: 'circle', value: 'circle' }, { label: 'hex', value: 'hex' }]" />
        <DocSelect v-if="doc.id === 'status-tag'" v-model="statusType" :options="[{ label: 'normal', value: 'normal' }, { label: 'offline', value: 'offline' }, { label: 'warning', value: 'warning' }, { label: 'alarm', value: 'alarm' }, { label: 'info', value: 'info' }]" />
        <DocSelect v-if="doc.id === 'metric-row'" v-model="metricRowVariant" :options="[{ label: 'default', value: 'default' }, { label: 'card', value: 'card' }, { label: 'compact', value: 'compact' }]" />
        <DocSelect v-if="doc.id === 'risk-tag'" v-model="riskLevel" :options="[{ label: 'light', value: 'light' }, { label: 'heavy', value: 'heavy' }]" />
        <DocSelect v-if="doc.id === 'banner-title'" v-model="bannerVariant" :options="[{ label: 'line', value: 'line' }, { label: 'neon', value: 'neon' }, { label: 'notch', value: 'notch' }, { label: 'glow', value: 'glow' }]" />
        <DocSelect v-if="doc.id === 'company-title'" v-model="companyVariant" :options="[{ label: 'company', value: 'company' }, { label: 'split', value: 'split' }, { label: 'nav', value: 'nav' }]" />
        <button v-if="doc.id === 'dialog'" type="button" class="detail__btn" @click="dialogOpen = true">打开弹窗</button>
        <button v-if="doc.id === 'digital-flop'" type="button" class="detail__btn" @click="randomize">随机数值</button>
        <label v-if="doc.id === 'water-level-pond'" class="detail__range">
          <span>水位 {{ waterValue }}%</span>
          <input v-model.number="waterValue" type="range" min="0" max="100" />
        </label>
        <label v-if="doc.id === 'percent-pond'" class="detail__range">
          <span>进度 {{ percentValue }}%</span>
          <input v-model.number="percentValue" type="range" min="0" max="100" />
        </label>
      </div>
    </header>

    <section
      class="detail__stage"
      :class="{
        'is-decoration': doc.category === 'decoration',
        'is-center':
          doc.id === 'button' ||
          doc.id === 'icon-frame' ||
          doc.id === 'dialog' ||
          doc.id === 'marker' ||
          doc.id === 'badge' ||
          doc.id === 'point-marker' ||
          doc.id === 'plate' ||
          doc.id === 'label' ||
          doc.id === 'glass-button' ||
          doc.id === 'pedestal' ||
          doc.id === 'status-tag' ||
          doc.id === 'metric-badge' ||
          doc.id === 'risk-tag' ||
          doc.id === 'metric-row' ||
          doc.id === 'stat-card' ||
          doc.id === 'indicator-card' ||
          doc.id === 'holo-card' ||
          doc.id === 'small-title' ||
          doc.id === 'tech-title',
        'is-map': doc.id === 'map-popup',
      }"
      :style="{ height: doc.stageHeight }"
    >
      <div v-if="doc.id === 'dialog'" class="dialog-demo">
        <span>下方为内联预览，点击右上角「打开弹窗」可查看遮罩弹窗</span>
      </div>

      <div v-if="doc.id === 'dialog'" class="dialog-demo">
        <span>点击右上角「打开弹窗」预览</span>
        <strong>科技风弹窗 DvDialog</strong>
        <p>四角高亮 · 遮罩 · ESC 关闭 · 4 种配色</p>
      </div>

      <component v-else-if="doc.id !== 'dialog'" :is="doc.component" v-bind="demoProps" :style="demoStyle" @update:model-value="onDemoUpdate">
        <template v-if="doc.id === 'scroll-board'" #cell="{ row, column }">
          <span v-if="column === 3" class="status" :class="statusClass(String(row[3]))">{{ row[3] }}</span>
          <template v-else>{{ row[column] }}</template>
        </template>

        <span v-if="doc.id === 'button'">PRIMARY BUTTON</span>

        <div v-else-if="doc.id === 'background'" class="background-demo">
          <span>DYNAMIC BACKGROUND</span>
          <strong>数据大屏动态背景</strong>
          <p>雨滴 · 流光曲线 · 网格 · 辉光</p>
        </div>

        <div v-else-if="doc.id === 'holo-card'" class="holo-demo">
          <span>REAL-TIME · AI GENERATED</span>
          <strong>128,456</strong>
          <p>全息卡片内容区域 · 支持任意插槽</p>
        </div>

        <div v-else-if="doc.id === 'aurora-background'" class="aurora-demo">
          <span>AURORA BACKGROUND</span>
          <strong>极光动态背景</strong>
          <p>流动光斑 · 网格 · 暗角</p>
        </div>

        <div v-else-if="doc.id === 'panel'" class="panel-demo">
          <strong>大屏面板内容</strong>
          <p>当前风格：{{ panelVariant }}</p>
          <span>内容通过默认插槽放入，可放图表、列表或指标。</span>
        </div>

        <div v-else-if="doc.id === 'frame'" class="frame-demo">
          <span>FRAME CONTENT</span>
          <strong>科技边框内容区</strong>
          <p>当前风格：{{ frameVariant }}</p>
        </div>

        <span v-else-if="doc.id === 'pedestal'" class="pedestal-demo">◎</span>

        <svg v-else-if="doc.id === 'icon-frame'" viewBox="0 0 48 48" fill="none">
          <path
            d="M14 30h18a7 7 0 0 0 1.4-13.86A10 10 0 0 0 14 17.5 6.25 6.25 0 0 0 14 30Z"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linejoin="round"
          />
          <path d="M20 34.5h8M23 39h2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
        </svg>

        <div v-else-if="doc.id === 'dialog' && !dialogOpen" class="dialog-preview">
          <p>此处为弹窗内容区域，可通过默认插槽放入表格、表单或告警信息。</p>
          <div class="dialog-grid" :style="{ '--demo-accent': dialogAccent }">
            <span>设备总数 <b>1,286</b></span>
            <span>在线设备 <b>1,204</b></span>
            <span>当前告警 <b>12</b></span>
            <span>今日处理 <b>96%</b></span>
          </div>
        </div>

        <div v-else-if="doc.category === 'border'" class="border-demo">
          <strong>{{ doc.name }}</strong>
          <span>DATA SCREEN UI</span>
        </div>
      </component>
    </section>

    <section v-if="doc.id === 'marker'" class="marker-gallery">
      <div v-for="shape in markerShapes" :key="shape" class="marker-gallery__row">
        <span class="marker-gallery__name">{{ shape }}</span>
        <div class="marker-gallery__cells">
          <div v-for="type in markerTypes" :key="type" class="marker-gallery__cell">
            <DvMarker
              :shape="shape"
              :type="type"
              :icon="shape === 'parking' ? 'P' : ''"
              :label="shape === 'label' ? '标签' : '滨江宝龙广场'"
              :size="32"
            />
          </div>
        </div>
      </div>
    </section>

    <DvDialog v-if="doc.id === 'dialog'" v-model="dialogOpen" title="实时数据" :variant="dialogVariant">
      <p class="dialog-text">此处为弹窗内容区域，可通过默认插槽放入表格、表单或告警信息。</p>
      <div class="dialog-grid" :style="{ '--demo-accent': dialogAccent }">
        <span>设备总数 <b>1,286</b></span>
        <span>在线设备 <b>1,204</b></span>
        <span>当前告警 <b>12</b></span>
        <span>今日处理 <b>96%</b></span>
      </div>
    </DvDialog>

    <div class="detail__section-title">使用代码</div>
    <CodeBlock :code="demoCode" class="detail__code" />

    <PropsTable :rows="doc.props" :title="`${doc.name} API`" />

    <nav class="detail__pager">
      <router-link v-if="prev" :to="`/components/${prev.id}`" class="detail__pager-link">
        <span>← 上一个</span>
        <strong>{{ prev.name }}</strong>
      </router-link>
      <span v-else />
      <router-link v-if="next" :to="`/components/${next.id}`" class="detail__pager-link is-next">
        <span>下一个 →</span>
        <strong>{{ next.name }}</strong>
      </router-link>
    </nav>
  </div>

  <div v-else class="detail__empty">
    <p>未找到该组件。</p>
    <router-link to="/" class="btn btn--primary">返回概览</router-link>
  </div>
</template>

<style scoped>
.detail {
  max-width: 1000px;
}

.detail__crumb {
  display: flex;
  gap: 7px;
  align-items: center;
  margin-bottom: 16px;
  font-size: 12px;
  color: #8fa2b8;
}

.detail__crumb a {
  color: #7b8ca3;
  text-decoration: none;
}

.detail__crumb a:hover {
  color: #0b7fbe;
}

.detail__crumb strong {
  font-weight: 500;
  color: #1f2d3d;
}

.detail__head {
  display: flex;
  gap: 24px;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 18px;
}

.detail__badge {
  display: inline-block;
  padding: 3px 9px;
  margin-bottom: 8px;
  font-size: 10px;
  color: #0b7fbe;
  letter-spacing: 0.08em;
  background: #eaf8ff;
  border: 1px solid #cceeff;
  border-radius: 999px;
}

.detail__intro h1 {
  display: flex;
  gap: 12px;
  align-items: baseline;
  margin: 0;
  font-size: 28px;
  font-weight: 700;
  color: #16263b;
}

.detail__intro h1 em {
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  color: #8fa2b8;
}

.detail__intro p {
  max-width: 680px;
  margin: 8px 0 0;
  font-size: 13px;
  line-height: 1.75;
  color: #61748c;
}

.detail__actions {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: flex-end;
}

.detail__btn {
  padding: 6px 12px;
  font-size: 12px;
  color: #0b7fbe;
  cursor: pointer;
  background: #eaf8ff;
  border: 1px solid #cceeff;
  border-radius: 6px;
}

.detail__btn:hover {
  background: #d8f2ff;
}

.detail__range {
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: flex-end;
  font-size: 11px;
  color: #61748c;
}

.detail__range input {
  width: 140px;
}

.detail__stage {
  position: relative;
  display: flex;
  align-items: stretch;
  justify-content: center;
  padding: 30px;
  background-color: #070d1a;
  background-image:
    linear-gradient(rgba(0, 194, 255, 0.055) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 194, 255, 0.055) 1px, transparent 1px);
  background-size: 28px 28px;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(7, 22, 44, 0.18);
}

.detail__stage.is-decoration {
  align-items: center;
}

.detail__stage.is-center {
  align-items: center;
  justify-content: center;
}

.detail__stage.is-map {
  position: relative;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background-color: #050e1c;
  background-image:
    radial-gradient(circle at 50% 62%, rgba(0, 194, 255, 0.2), transparent 18%),
    radial-gradient(circle at 22% 30%, rgba(0, 120, 255, 0.12), transparent 30%),
    linear-gradient(rgba(0, 194, 255, 0.075) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 194, 255, 0.075) 1px, transparent 1px);
  background-size: 100% 100%, 100% 100%, 30px 30px, 30px 30px;
}

/* 文档预览里让弹窗进入普通流，避免 absolute 定位跑到页面上 */
.detail__stage.is-map :deep(.dv-map-popup) {
  position: relative;
  top: auto !important;
  left: auto !important;
  transform: none;
}

.marker-gallery {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  margin-top: 16px;
  background: #070d1a;
  border: 1px solid #12213a;
  border-radius: 8px;
}

.marker-gallery__row {
  display: flex;
  gap: 12px;
  align-items: center;
}

.marker-gallery__name {
  flex: none;
  width: 72px;
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 11px;
  color: rgba(216, 243, 255, 0.45);
}

.marker-gallery__cells {
  display: grid;
  flex: 1;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}

.marker-gallery__cell {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 84px;
  background: rgba(3, 10, 20, 0.7);
  border: 1px solid rgba(0, 194, 255, 0.08);
  border-radius: 4px;
}

.detail__stage.is-map::before {
  position: absolute;
  top: 62%;
  left: 50%;
  width: 10px;
  height: 10px;
  content: '';
  background: #00e4ff;
  border: 2px solid rgba(234, 252, 255, 0.9);
  border-radius: 50%;
  box-shadow:
    0 0 0 6px rgba(0, 194, 255, 0.12),
    0 0 18px #00e4ff;
  transform: translate(-50%, -50%);
}

.detail__stage.is-map::after {
  position: absolute;
  top: 62%;
  left: 50%;
  width: 90px;
  height: 90px;
  content: '';
  border: 1px solid rgba(0, 194, 255, 0.28);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  animation: map-pulse 2.4s ease-out infinite;
}

@keyframes map-pulse {
  0% {
    opacity: 0.7;
    transform: translate(-50%, -50%) scale(0.35);
  }

  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(1.4);
  }
}

.detail__select {
  padding: 5px 9px;
  font-family: inherit;
  font-size: 12px;
  color: #0b7fbe;
  cursor: pointer;
  background: #eaf8ff;
  border: 1px solid #cceeff;
  border-radius: 6px;
}

.background-demo {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #d8f3ff;
  text-align: center;
}

.background-demo span {
  font-size: 10px;
  color: rgba(124, 245, 255, 0.55);
  letter-spacing: 0.28em;
}

.background-demo strong {
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-shadow: 0 0 18px rgba(0, 194, 255, 0.5);
}

.background-demo p {
  margin: 0;
  font-size: 11px;
  color: rgba(216, 243, 255, 0.45);
  letter-spacing: 0.12em;
}

.panel-demo {
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 100%;
  color: #cfe8ff;
}

.panel-demo strong {
  font-size: 16px;
  letter-spacing: 0.08em;
}

.panel-demo p {
  margin: 0;
  font-size: 12px;
  color: #7cf5ff;
}

.panel-demo span {
  font-size: 12px;
  line-height: 1.7;
  color: rgba(216, 243, 255, 0.5);
}

.dialog-demo {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.dialog-demo span {
  font-size: 11px;
  color: rgba(124, 245, 255, 0.5);
  letter-spacing: 0.08em;
}

.dialog-demo strong {
  font-size: 20px;
  color: #eafcff;
  letter-spacing: 0.08em;
  text-shadow: 0 0 16px rgba(0, 194, 255, 0.4);
}

.dialog-demo p {
  margin: 0;
  font-size: 11px;
  color: rgba(216, 243, 255, 0.45);
}

.dialog-text {
  margin: 0 0 14px;
  font-size: 13px;
  line-height: 1.8;
  color: #cfe8ff;
}

.dialog-preview {
  font-size: 12px;
  line-height: 1.8;
  color: #cfe8ff;
}

.dialog-preview p {
  margin: 0 0 14px;
}

.dialog-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.dialog-grid span {
  padding: 10px 14px;
  font-size: 12px;
  color: rgba(216, 243, 255, 0.65);
  background: color-mix(in srgb, var(--demo-accent, #00c2ff) 9%, transparent);
  border: 1px solid color-mix(in srgb, var(--demo-accent, #00c2ff) 26%, transparent);
  border-radius: 2px;
}

.dialog-grid b {
  margin-left: 6px;
  color: var(--demo-accent, #7cf5ff);
  font-variant-numeric: tabular-nums;
}

.frame-demo {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
}

.frame-demo span {
  font-size: 10px;
  color: rgba(124, 245, 255, 0.5);
  letter-spacing: 0.22em;
}

.holo-demo {
  display: flex;
  flex-direction: column;
  gap: 6px;
  justify-content: center;
  height: 100%;
}

.holo-demo span {
  font-size: 10px;
  color: rgba(124, 245, 255, 0.55);
  letter-spacing: 0.24em;
}

.holo-demo strong {
  font-family: 'DIN Alternate', 'Bahnschrift', 'Segoe UI', sans-serif;
  font-size: 42px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #ffffff;
  text-shadow: 0 0 20px rgba(0, 228, 255, 0.6);
}

.holo-demo p {
  margin: 0;
  font-size: 12px;
  color: rgba(216, 243, 255, 0.55);
}

.aurora-demo {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
}

.aurora-demo span {
  font-size: 10px;
  color: rgba(124, 245, 255, 0.55);
  letter-spacing: 0.28em;
}

.aurora-demo strong {
  font-size: 30px;
  font-weight: 600;
  color: #eafcff;
  letter-spacing: 0.14em;
  text-shadow: 0 0 24px rgba(0, 228, 255, 0.5);
}

.aurora-demo p {
  margin: 0;
  font-size: 12px;
  color: rgba(216, 243, 255, 0.55);
}

.frame-demo strong {
  font-size: 22px;
  font-weight: 600;
  color: #eafcff;
  letter-spacing: 0.1em;
  text-shadow: 0 0 14px rgba(0, 194, 255, 0.45);
}

.frame-demo p {
  margin: 0;
  font-size: 11px;
  color: rgba(216, 243, 255, 0.45);
}

.pedestal-demo {
  font-size: 34px;
  line-height: 1;
  color: var(--dv-pedestal-color, #00c2ff);
  filter: drop-shadow(0 0 10px rgba(0, 194, 255, 0.6));
}

.border-demo {
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #cfe8ff;
}

.border-demo strong {
  font-size: 22px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-shadow: 0 0 14px rgba(0, 194, 255, 0.45);
}

.border-demo span {
  font-size: 10px;
  color: rgba(124, 245, 255, 0.45);
  letter-spacing: 0.22em;
}

.detail__section-title {
  margin: 26px 0 8px;
  font-size: 13px;
  font-weight: 600;
  color: #1f2d3d;
}

.detail__code {
  border: 1px solid #12213a;
  border-radius: 10px;
}

.detail__pager {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-top: 34px;
  font-size: 12px;
}

.detail__pager-link {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 16px;
  text-decoration: none;
  background: #ffffff;
  border: 1px solid #e6edf5;
  border-radius: 8px;
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.detail__pager-link:hover {
  border-color: #b6e3ff;
  transform: translateY(-1px);
}

.detail__pager-link span {
  font-size: 10px;
  color: #8fa2b8;
}

.detail__pager-link strong {
  font-size: 13px;
  color: #0b7fbe;
}

.detail__pager-link.is-next {
  margin-left: auto;
  text-align: right;
}

.detail__empty {
  padding: 80px 0;
  text-align: center;
}

.detail__empty p {
  margin-bottom: 18px;
  color: #7b8ca3;
}

.status {
  display: inline-flex;
  align-items: center;
  padding: 1px 8px;
  font-size: 11px;
  border-radius: 999px;
}

.status.is-warning {
  color: #ffd88a;
  background: rgba(255, 200, 87, 0.12);
  border: 1px solid rgba(255, 200, 87, 0.35);
}

.status.is-success {
  color: #7cf5c8;
  background: rgba(0, 228, 161, 0.1);
  border: 1px solid rgba(0, 228, 161, 0.3);
}

.status.is-danger {
  color: #ff9d9d;
  background: rgba(255, 90, 90, 0.1);
  border: 1px solid rgba(255, 90, 90, 0.32);
}

.detail__intro h1 {
  flex-wrap: wrap;
}

.detail__intro h1 em {
  flex: none;
  white-space: nowrap;
}

.detail__code {
  max-width: 100%;
  overflow-x: auto;
}

@media (max-width: 700px) {
  .detail__head {
    flex-direction: column;
    gap: 12px;
    align-items: stretch;
  }

  .detail__intro h1 {
    gap: 6px;
    font-size: 22px;
  }

  .detail__intro p {
    max-width: 100%;
  }

  .detail__actions {
    flex-wrap: wrap;
    justify-content: flex-start;
  }

  .detail__stage {
    padding: 16px;
  }

  .detail__pager {
    gap: 12px;
  }
}
</style>
