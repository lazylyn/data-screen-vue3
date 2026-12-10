export interface AuroraBackgroundProps {
  /** 极光颜色，默认 3 色 */
  colors?: string[]
  /** 背景色 */
  backgroundColor?: string
  /** 动画速度倍率，默认 1（数值越大越慢） */
  speed?: number
  /** 是否显示网格，默认 true */
  grid?: boolean
}
