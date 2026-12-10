export interface ConicalColumnChartDataItem {
  name: string
  value: number
  color?: string
}

export interface ConicalColumnChartProps {
  /** 数据项 */
  data?: ConicalColumnChartDataItem[]
  /** 柱体颜色，按顺序循环 */
  colors?: string[]
  /** 数值单位 */
  unit?: string
  /** 是否显示柱顶数值，默认 true */
  showValue?: boolean
  /** 最大值，默认取数据最大值 */
  max?: number
  /** 数值格式化 */
  valueFormatter?: (item: ConicalColumnChartDataItem) => string
}
