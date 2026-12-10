export type StatTrend = 'up' | 'down' | 'flat'

export interface StatCardProps {
  /** 指标名称 */
  title?: string
  /** 指标值 */
  value?: string | number
  /** 小数位数，默认 0 */
  decimals?: number
  /** 单位 */
  unit?: string
  /** 趋势文案，如 +12.4% */
  trend?: string
  /** 趋势方向，默认 up */
  trendType?: StatTrend
  /** 主题色 */
  color?: string
}
