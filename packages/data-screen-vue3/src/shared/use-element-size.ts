import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

export interface ElementSize {
  width: number
  height: number
}

/**
 * 观察元素尺寸，供需要按像素绘制 SVG / Canvas 的大屏组件使用。
 * ResizeObserver 不可用时回退到 window.resize。
 */
export function useElementSize<T extends Element>(): {
  target: Ref<T | null>
  width: Ref<number>
  height: Ref<number>
  size: Ref<ElementSize>
} {
  const target = ref<T | null>(null) as Ref<T | null>
  const width = ref(0)
  const height = ref(0)
  const size = ref<ElementSize>({ width: 0, height: 0 })

  let observer: ResizeObserver | null = null

  const measure = (): void => {
    const element = target.value
    if (!element) return
    const htmlElement = element as unknown as HTMLElement
    // 使用布局尺寸而不是 getBoundingClientRect，避免父级 transform: scale() 造成重复缩放
    const measuredWidth = htmlElement.offsetWidth ?? 0
    const measuredHeight = htmlElement.offsetHeight ?? 0
    const rect = measuredWidth && measuredHeight ? null : element.getBoundingClientRect()
    width.value = Math.max(0, Math.round(measuredWidth || rect?.width || 0))
    height.value = Math.max(0, Math.round(measuredHeight || rect?.height || 0))
    size.value = { width: width.value, height: height.value }
  }

  onMounted(() => {
    measure()
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => measure())
      if (target.value) observer.observe(target.value)
    }
    window.addEventListener('resize', measure)
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    observer = null
    window.removeEventListener('resize', measure)
  })

  return { target, width, height, size }
}
