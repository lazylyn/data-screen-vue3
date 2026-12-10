export interface LineChartSeries {
  name: string
  data: number[]
  color?: string
  /** 该系列是否显示面积，默认跟随 showArea */
  area?: boolean
}

export interface LineChartProps {
  /** x 轴分类 */
  xAxis?: string[]
  /** 系列数据 */
  series?: LineChartSeries[]
  /** 调色板 */
  colors?: string[]
  /** 是否平滑曲线，默认 true */
  smooth?: boolean
  /** 是否显示图例，默认 true */
  showLegend?: boolean
  /** 是否显示面积，默认 true */
  showArea?: boolean
  /** 数值单位 */
  unit?: string
}
