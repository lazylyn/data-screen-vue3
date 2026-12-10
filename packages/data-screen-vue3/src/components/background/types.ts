export interface BackgroundProps {
  /** 是否显示 canvas 雨滴，默认 true */
  rain?: boolean
  /** 是否显示虚线流光，默认 true */
  lines?: boolean
  /** 是否显示网格，默认 true */
  grid?: boolean
  /** 主题色 */
  color?: string
  /** 背景色 */
  backgroundColor?: string
  /** 雨滴数量，默认 36 */
  density?: number
  /** 雨滴速度倍率，默认 1 */
  speed?: number
}
