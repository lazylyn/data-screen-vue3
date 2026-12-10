export interface ScatterPoint {
  name?: string
  value: [number, number]
  size?: number
}

export interface ScatterSeries {
  name: string
  data: ScatterPoint[]
  color?: string
}

export interface ScatterChartProps {
  /** 系列数据 */
  series?: ScatterSeries[]
  /** x 轴名称 */
  xName?: string
  /** y 轴名称 */
  yName?: string
  /** 数值单位 */
  unit?: string
  /** 是否显示图例，默认 true */
  showLegend?: boolean
  /** 默认点大小，默认 10 */
  symbolSize?: number
}
