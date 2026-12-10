export interface PieChartDataItem {
  name: string
  value: number
  color?: string
}

export interface PieChartProps {
  /** 数据 */
  data?: PieChartDataItem[]
  /** 调色板 */
  colors?: string[]
  /** 数值单位 */
  unit?: string
  /** 是否环形图，默认 true */
  donut?: boolean
  /** 环形内径，默认 58% */
  innerRadius?: string
  /** 环心标题 */
  centerTitle?: string
  /** 环心数值，默认自动计算总量 */
  centerValue?: string | number
  /** 是否显示图例，默认 true */
  showLegend?: boolean
  /** 是否玫瑰图 */
  roseType?: boolean
}
