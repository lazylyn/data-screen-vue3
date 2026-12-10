export type MetricGridVariant = 'square' | 'compact' | 'round'

export interface MetricGridItem {
  label: string
  value: string | number
  unit?: string
  icon?: string
  color?: string
  trend?: string
}

export interface MetricGridProps {
  /** 指标项 */
  items?: MetricGridItem[]
  /** 列数，默认 4 */
  columns?: number
  /** 风格，默认 square */
  variant?: MetricGridVariant
  /** 默认主题色 */
  color?: string
}
