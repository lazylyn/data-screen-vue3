export interface PercentPondProps {
  /** 百分比 0 - 100 */
  value?: number
  /** 进度色 */
  color?: string
  /** 轨道色 */
  trackColor?: string
  /** 进度条宽度，默认 12 */
  lineWidth?: number
  /** 是否显示中间文字，默认 true */
  showText?: boolean
  /** 文字颜色 */
  textColor?: string
  /** 字号，默认 26 */
  fontSize?: number
  /** 文字格式化，默认显示百分比 */
  formatter?: (value: number) => string
}
