export interface RadarIndicator {
  name: string
  max: number
}

export interface RadarSeries {
  name: string
  data: number[]
  color?: string
}

export interface RadarChartProps {
  /** 指标轴 */
  indicators?: RadarIndicator[]
  /** 数据系列 */
  series?: RadarSeries[]
  /** 调色板 */
  colors?: string[]
  /** 是否显示图例，默认 true */
  showLegend?: boolean
  /** 雷达形状，默认 polygon */
  shape?: 'polygon' | 'circle'
}
