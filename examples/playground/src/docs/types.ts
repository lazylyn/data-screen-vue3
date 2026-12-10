import type { Component } from 'vue'

export interface PropRow {
  name: string
  type: string
  default: string
  description: string
}

export type ComponentCategory = 'border' | 'decoration' | 'data' | 'chart' | 'other'

export interface ComponentDoc {
  /** 路由参数，如 border-box-8 */
  id: string
  /** 组件名，如 DvBorderBox8 */
  name: string
  /** 中文短名，如 边框 8 */
  title: string
  category: ComponentCategory
  description: string
  component: Component
  /** 演示用 props */
  demoProps: Record<string, unknown>
  /** 演示区高度 */
  stageHeight: string
  /** 代码示例 */
  code: string
  props: PropRow[]
}

export const categoryLabels: Record<ComponentCategory, string> = {
  border: '边框 BorderBox',
  decoration: '装饰 Decoration',
  data: '数据组件',
  chart: '图表 Charts',
  other: '其他',
}

export const categoryOrder: ComponentCategory[] = ['border', 'decoration', 'data', 'chart', 'other']
