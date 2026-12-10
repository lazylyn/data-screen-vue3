export type MetricBadgeShape = 'circle' | 'hex'

export interface MetricBadgeProps {
  /** 数值 */
  value?: string | number
  /** 单位 */
  unit?: string
  /** 指标名称 */
  label?: string
  /** 外框形状，默认 circle */
  shape?: MetricBadgeShape
  /** 主题色 */
  color?: string
  /** 尺寸（px），默认 108 */
  size?: number
  /** 趋势文案，如 +12.4% */
  trend?: string
  /** 趋势方向 */
  trendType?: 'up' | 'down' | 'flat'
}
