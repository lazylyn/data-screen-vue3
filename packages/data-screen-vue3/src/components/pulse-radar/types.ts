export interface RadarBlip {
  /** 角度 0-360，0 为正上方 */
  angle: number
  /** 距圆心距离百分比 0-100 */
  distance: number
  label?: string
  color?: string
}

export interface PulseRadarProps {
  /** 目标点 */
  blips?: RadarBlip[]
  /** 主题色 */
  color?: string
  /** 扫描一圈秒数，默认 4 */
  speed?: number
  /** 是否显示标签 */
  showLabels?: boolean
}
