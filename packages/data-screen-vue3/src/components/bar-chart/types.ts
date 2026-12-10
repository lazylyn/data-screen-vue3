export interface BarChartDataItem {
  name: string
  value: number
  color?: string
}

export interface BarChartProps {
  /** 数据 */
  data?: BarChartDataItem[]
  /** 主色，可传多个用于渐变 */
  colors?: string[]
  /** 数值单位 */
  unit?: string
  /** 是否横向条形图，默认 false */
  horizontal?: boolean
  /** 是否显示数值标签，默认 true */
  showValue?: boolean
  /** 数值轴最大值 */
  max?: number
}
