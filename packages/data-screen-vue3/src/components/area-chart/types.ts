export interface AreaChartSeries {
  name: string
  data: number[]
  color?: string
}

export interface AreaChartProps {
  /** x 轴分类 */
  xAxis?: string[]
  /** 多系列数据 */
  series?: AreaChartSeries[]
  /** 是否堆叠，默认 false */
  stacked?: boolean
  /** 是否平滑，默认 true */
  smooth?: boolean
  /** 是否显示图例，默认 true */
  showLegend?: boolean
  /** 数值单位 */
  unit?: string
}
