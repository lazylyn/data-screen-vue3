export interface GaugeChartProps {
  /** 当前值 */
  value?: number
  /** 最小值，默认 0 */
  min?: number
  /** 最大值，默认 100 */
  max?: number
  /** 单位，默认 % */
  unit?: string
  /** 中心下方标题 */
  title?: string
  /** 主色 */
  color?: string
  /** 圆环宽度，默认 12 */
  lineWidth?: number
  /** 是否显示数值，默认 true */
  showValue?: boolean
}
