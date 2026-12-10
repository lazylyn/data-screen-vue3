export type WaterLevelPondShape = 'circle' | 'rect' | 'roundRect'

export interface WaterLevelPondProps {
  /** 水位百分比 0 - 100 */
  value?: number
  /** 形状，默认 circle */
  shape?: WaterLevelPondShape
  /** 水波颜色，按波浪顺序取色 */
  colors?: string[]
  /** 波浪数量，默认 3 */
  waveCount?: number
  /** 波浪振幅，默认 8（SVG 用户单位） */
  waveHeight?: number
  /** 波浪透明度，默认 0.75 */
  waveOpacity?: number
  /** 容器内部背景色 */
  backgroundColor?: string
  /** 边框颜色 */
  borderColor?: string
  /** 边框宽度，默认 2 */
  borderWidth?: number
  /** 是否显示中间文字，默认 true */
  showText?: boolean
  /** 文字颜色 */
  textColor?: string
  /** 字号，默认 26 */
  fontSize?: number
  /** 文字格式化，默认显示百分比 */
  formatter?: (value: number) => string
}
