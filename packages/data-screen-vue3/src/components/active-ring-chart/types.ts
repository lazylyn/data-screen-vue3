export interface ActiveRingChartDataItem {
  name: string
  value: number
  /** 单独指定该扇区颜色，优先于 colors */
  color?: string
}

export interface ActiveRingChartProps {
  /** 扇区数据 */
  data?: ActiveRingChartDataItem[]
  /** 调色板 */
  colors?: string[]
  /** 圆环宽度，默认 14 */
  lineWidth?: number
  /** 自动轮播间隔（ms），默认 3000；传 0 关闭 */
  activeTime?: number
  /** 是否显示图例，默认 true */
  showLegend?: boolean
  /** 图例/中心标题后缀，如「占比」 */
  centerTitle?: string
  /** 中心数值格式化：(item, percent, total) => string */
  valueFormatter?: (item: ActiveRingChartDataItem, percent: number, total: number) => string
}
