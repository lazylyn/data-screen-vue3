export interface FunnelChartDataItem {
  name: string
  value: number
  color?: string
}

export interface FunnelChartProps {
  /** 漏斗数据，建议按数值从大到小传入 */
  data?: FunnelChartDataItem[]
  /** 调色板 */
  colors?: string[]
  /** 数值单位 */
  unit?: string
  /** 是否显示标签，默认 true */
  showLabel?: boolean
  /** 层级间距（px），默认 2 */
  gap?: number
}
