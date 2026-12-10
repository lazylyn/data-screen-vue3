export type PointMarkerVariant = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13

export interface PointMarkerProps {
  /** 样式编号 1-13 */
  variant?: PointMarkerVariant
  /** 主题色 */
  color?: string
  /** 标签文案 */
  label?: string
  /** 数值，部分样式显示在上方 */
  value?: string | number
  /** 尺寸（px），默认 40 */
  size?: number
  /** 呼吸光圈，默认 true */
  pulse?: boolean
}
