export type IndicatorVariant =
  | 'icon-left'
  | 'icon-top'
  | 'glass'
  | 'outline'
  | 'gradient'
  | 'dual'
  | 'triple'
  | 'ring'
  | 'bracket'

export interface IndicatorMetric {
  label: string
  value: string | number
}

export interface IndicatorCardProps {
  /** 指标名称 */
  title?: string
  /** 主数值 */
  value?: string | number
  /** 小数位数，默认 0 */
  decimals?: number
  /** 单位 */
  unit?: string
  /** 趋势文案 */
  trend?: string
  /** 副指标，dual / triple 风格使用 */
  secondary?: IndicatorMetric[]
  /** 视觉风格，默认 icon-left */
  variant?: IndicatorVariant
  /** 主题色 */
  color?: string
}
