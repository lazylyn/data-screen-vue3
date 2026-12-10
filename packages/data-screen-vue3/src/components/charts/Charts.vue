<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import type { ECharts, EChartsOption } from 'echarts'

defineOptions({ name: 'DvCharts' })

const props = withDefaults(
  defineProps<{
    /** ECharts option */
    option?: EChartsOption
    /** 主题名或主题对象 */
    theme?: string | Record<string, unknown>
    /** 容器尺寸变化时自动 resize，默认 true */
    autoresize?: boolean
    /** 显示加载动画 */
    loading?: boolean
    /** 加载文案 */
    loadingText?: string
    /** 更新 option 时是否整体替换，默认 false */
    notMerge?: boolean
    /** 渲染器，默认 canvas */
    renderer?: 'canvas' | 'svg'
  }>(),
  {
    option: undefined,
    theme: undefined,
    autoresize: true,
    loading: false,
    loadingText: '加载中...',
    notMerge: false,
    renderer: 'canvas',
  },
)

const emit = defineEmits<{
  (event: 'ready', chart: ECharts): void
  (event: 'click', params: unknown): void
}>()

const containerRef = ref<HTMLDivElement | null>(null)
const chart = shallowRef<ECharts | null>(null)
let resizeObserver: ResizeObserver | null = null
let disposed = false

function resize(): void {
  chart.value?.resize()
}

async function init(): Promise<void> {
  const element = containerRef.value
  if (!element || chart.value) return

  const module = await import('echarts')
  const echarts = (module as unknown as { default?: { init: typeof module.init } }).default?.init
    ? (module as unknown as { default: typeof module }).default
    : module
  if (disposed || !containerRef.value) return

  const instance = echarts.init(containerRef.value, props.theme as string | object | undefined, {
    renderer: props.renderer,
  })
  chart.value = instance
  if (props.option) instance.setOption(props.option)
  if (props.loading) instance.showLoading('default', { text: props.loadingText })
  instance.on('click', (params: unknown) => emit('click', params))

  if (props.autoresize) {
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => instance.resize())
      resizeObserver.observe(containerRef.value)
    } else {
      window.addEventListener('resize', resize)
    }
  }

  emit('ready', instance)
}

watch(
  () => props.option,
  (option) => {
    if (option && chart.value) chart.value.setOption(option, { notMerge: props.notMerge })
  },
  { deep: true },
)

watch(
  () => props.loading,
  (loading) => {
    if (!chart.value) return
    if (loading) chart.value.showLoading('default', { text: props.loadingText })
    else chart.value.hideLoading()
  },
)

onMounted(() => {
  void init()
})

onBeforeUnmount(() => {
  disposed = true
  resizeObserver?.disconnect()
  resizeObserver = null
  window.removeEventListener('resize', resize)
  chart.value?.dispose()
  chart.value = null
})

defineExpose({
  getInstance: (): ECharts | null => chart.value,
  resize,
})
</script>

<template>
  <div ref="containerRef" class="dv-charts" />
</template>

<style scoped>
.dv-charts {
  width: 100%;
  height: 100%;
  min-height: 40px;
}
</style>
