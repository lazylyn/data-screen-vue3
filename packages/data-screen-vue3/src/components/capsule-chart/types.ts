export interface CapsuleChartDataItem {
  name: string
  value: number
  color?: string
}

export interface CapsuleChartProps {
  /** 数据项 */
  data?: CapsuleChartDataItem[]
  /** 数值单位 */
  unit?: string
  /** 胶囊颜色，按顺序循环 */
  colors?: string[]
  /** 是否显示右侧数值，默认 true */
  showValue?: boolean
  /** 最大值，默认取数据最大值 */
  max?: number
  /** 数值格式化 */
  valueFormatter?: (item: CapsuleChartDataItem) => string
}
