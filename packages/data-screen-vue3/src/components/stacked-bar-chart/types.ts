export interface StackedBarSeries {
  name: string
  data: number[]
  color?: string
}

export interface StackedBarChartProps {
  /** x 轴分类 */
  xAxis?: string[]
  /** 多系列数据 */
  series?: StackedBarSeries[]
  /** 是否堆叠，默认 true */
  stacked?: boolean
  /** 是否横向，默认 false */
  horizontal?: boolean
  /** 数值单位 */
  unit?: string
  /** 是否显示图例，默认 true */
  showLegend?: boolean
  /** 堆叠分组名 */
  stackName?: string
}
