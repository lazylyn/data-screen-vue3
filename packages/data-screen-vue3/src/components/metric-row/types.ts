export type MetricRowVariant = 'default' | 'card' | 'compact'

export interface MetricRowProps {
  /** 指标名称 */
  label?: string
  /** 数值 */
  value?: string | number
  /** 单位 */
  unit?: string
  /** 趋势文案 */
  trend?: string
  /** 趋势方向 */
  trendType?: 'up' | 'down' | 'flat'
  /** 风格，默认 card */
  variant?: MetricRowVariant
  /** 主题色 */
  color?: string
  /** 头像 / 图片地址 */
  image?: string
}
